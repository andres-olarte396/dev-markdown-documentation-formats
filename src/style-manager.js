/**
 * Gestor de estilos académicos
 * Permite cargar y gestionar diferentes formatos: APA, IEEE, Vancouver, MLA, etc.
 */

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Estilos soportados
 */
export const SUPPORTED_STYLES = {
  apa: {
    name: 'APA 7',
    fullName: 'American Psychological Association (7th Edition)',
    configFile: 'apa.config.js',
    cssFile: 'apa.css',
    processorFile: 'apa.processor.js',
    domain: ['psicología', 'educación', 'ciencias sociales']
  },
  ieee: {
    name: 'IEEE',
    fullName: 'Institute of Electrical and Electronics Engineers',
    configFile: 'ieee.config.js',
    cssFile: 'ieee.css',
    processorFile: 'ieee.processor.js',
    domain: ['ingeniería', 'tecnología', 'computación']
  },
  vancouver: {
    name: 'Vancouver',
    fullName: 'Vancouver Citation Style',
    configFile: 'vancouver.config.js',
    cssFile: 'vancouver.css',
    processorFile: 'vancouver.processor.js',
    domain: ['medicina', 'ciencias biomédicas']
  },
  mla: {
    name: 'MLA',
    fullName: 'Modern Language Association',
    configFile: 'mla.config.js',
    cssFile: 'mla.css',
    processorFile: 'mla.processor.js',
    domain: ['humanidades', 'literatura']
  },
  chicago: {
    name: 'Chicago',
    fullName: 'Chicago Manual of Style',
    configFile: 'chicago.config.js',
    cssFile: 'chicago.css',
    processorFile: 'chicago.processor.js',
    domain: ['historia', 'ciencias sociales']
  },
  harvard: {
    name: 'Harvard',
    fullName: 'Harvard Citation Style',
    configFile: 'harvard.config.js',
    cssFile: 'harvard.css',
    processorFile: 'harvard.processor.js',
    domain: ['negocios', 'economía', 'ciencias sociales']
  },
  ama: {
    name: 'AMA',
    fullName: 'American Medical Association',
    configFile: 'ama.config.js',
    cssFile: 'ama.css',
    processorFile: 'ama.processor.js',
    domain: ['medicina', 'ciencias de la salud']
  }
};

/**
 * Obtiene información de un estilo
 */
export function getStyleInfo(styleName) {
  const style = SUPPORTED_STYLES[styleName.toLowerCase()];
  
  if (!style) {
    throw new Error(`Estilo no soportado: ${styleName}. Estilos disponibles: ${Object.keys(SUPPORTED_STYLES).join(', ')}`);
  }
  
  return style;
}

/**
 * Carga la configuración de un estilo
 */
export async function loadStyleConfig(styleName) {
  const style = getStyleInfo(styleName);
  const configPath = join(__dirname, '..', 'config', style.configFile);
  
  try {
    // Convertir a file:// URL para Windows
    const fileUrl = new URL(`file:///${configPath.replace(/\\/g, '/')}`);
    const config = await import(fileUrl.href);
    return config.default || config;
  } catch (error) {
    console.warn(`⚠️  No se pudo cargar configuración para ${style.name}: ${error.message}`);
    return null;
  }
}

/**
 * Obtiene la ruta del archivo CSS de un estilo
 */
export function getStyleCSSPath(styleName) {
  const style = getStyleInfo(styleName);
  return join(__dirname, '..', 'styles', style.cssFile);
}

/**
 * Carga el procesador de un estilo
 */
export async function loadStyleProcessor(styleName) {
  const style = getStyleInfo(styleName);
  const processorPath = join(__dirname, style.processorFile);
  
  try {
    // Convertir a file:// URL para Windows
    const fileUrl = new URL(`file:///${processorPath.replace(/\\/g, '/')}`);
    const processor = await import(fileUrl.href);
    return processor.default || processor;
  } catch (error) {
    console.warn(`⚠️  No se pudo cargar procesador para ${style.name}: ${error.message}`);
    return null;
  }
}

/**
 * Valida que un estilo esté completamente implementado
 */
export async function validateStyle(styleName) {
  const style = getStyleInfo(styleName);
  const validation = {
    style: styleName,
    fullName: style.fullName,
    config: false,
    css: false,
    processor: false,
    complete: false
  };
  
  // Validar configuración
  try {
    const config = await loadStyleConfig(styleName);
    validation.config = config !== null;
  } catch (error) {
    validation.config = false;
  }
  
  // Validar CSS
  try {
    const cssPath = getStyleCSSPath(styleName);
    const fs = await import('fs/promises');
    await fs.access(cssPath);
    validation.css = true;
  } catch (error) {
    validation.css = false;
  }
  
  // Validar procesador
  try {
    const processor = await loadStyleProcessor(styleName);
    validation.processor = processor !== null;
  } catch (error) {
    validation.processor = false;
  }
  
  // Marcar como completo si tiene todo
  validation.complete = validation.config && validation.css && validation.processor;
  
  return validation;
}

/**
 * Lista todos los estilos con su estado de implementación
 */
export async function listStyles() {
  const styles = [];
  
  for (const styleName of Object.keys(SUPPORTED_STYLES)) {
    const validation = await validateStyle(styleName);
    styles.push(validation);
  }
  
  return styles;
}

/**
 * Obtiene el estilo por defecto
 */
export function getDefaultStyle() {
  return 'apa';
}

/**
 * Muestra información de ayuda sobre estilos
 */
export function printStylesHelp() {
  console.log(`
📚 Estilos Académicos Soportados
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Estilo         Nombre Completo                              Dominio
──────────────────────────────────────────────────────────────────────
`);
  
  for (const [key, style] of Object.entries(SUPPORTED_STYLES)) {
    const paddedKey = key.toUpperCase().padEnd(14);
    const paddedName = style.fullName.padEnd(45);
    const domain = style.domain[0];
    console.log(`${paddedKey} ${paddedName} ${domain}`);
  }
  
  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Uso:
  npm run build <archivo.md> --style=<estilo>
  npm run build:word <archivo.md> --style=<estilo>

Ejemplos:
  npm run build ejemplos/ejemplo.md --style=apa
  npm run build ejemplos/ejemplo-ieee.md --style=ieee
  npm run build:word ejemplos/ejemplo.md --style=vancouver

Nota: APA es el estilo por defecto si no se especifica.
  `);
}

export default {
  SUPPORTED_STYLES,
  getStyleInfo,
  loadStyleConfig,
  getStyleCSSPath,
  loadStyleProcessor,
  validateStyle,
  listStyles,
  getDefaultStyle,
  printStylesHelp
};
