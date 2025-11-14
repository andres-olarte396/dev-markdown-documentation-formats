/**
 * Script de construcción para generar PDFs con múltiples formatos académicos
 * Soporta: APA 7, IEEE, Vancouver, MLA, Chicago, Harvard, AMA
 * Usa Puppeteer para renderizar HTML a PDF
 */

import puppeteer from 'puppeteer';
import { marked } from 'marked';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';
import { 
  SUPPORTED_STYLES,
  getStyleInfo, 
  loadStyleConfig, 
  getStyleCSSPath,
  loadStyleProcessor,
  getDefaultStyle,
  printStylesHelp
} from './style-manager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Extrae metadatos del frontmatter YAML
 */
function extractMetadata(markdown) {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
  const match = markdown.match(frontmatterRegex);
  
  if (!match) return { metadata: {}, content: markdown };
  
  try {
    const metadata = yaml.load(match[1]);
    const content = markdown.replace(frontmatterRegex, '').trim();
    return { metadata, content };
  } catch (error) {
    console.error('Error parseando frontmatter:', error);
    return { metadata: {}, content: markdown };
  }
}

/**
 * Calcula líneas aproximadas en una página y optimiza saltos
 * Basado en formato APA: Letter (27.94cm altura útil), line-height: 2, font: 12pt
 */
function optimizePageBreaks(html) {
  // Configuración APA
  const pageHeight = 27.94; // cm (Letter height)
  const topMargin = 2.54;
  const bottomMargin = 2.54;
  const usableHeight = pageHeight - topMargin - bottomMargin; // 22.86 cm
  
  const lineHeightCm = 0.635; // 12pt * 2 (line-height) ≈ 0.635 cm por línea
  const linesPerPage = Math.floor(usableHeight / lineHeightCm); // ~36 líneas
  
  // Agregar líneas invisibles antes de page-breaks para completar páginas
  // Esto evita páginas en blanco al forzar que el contenido use toda la página
  let processed = html;
  
  // Agregar separadores sutiles antes de page-breaks (solo si no están en divs especiales)
  processed = processed.replace(
    /(<\/(?:div|p|ul|ol)>)\s*(<div class="page-break"><\/div>)/g,
    '$1<div class="page-filler"></div>$2'
  );
  
  return processed;
}

/**
 * Aplica transformaciones APA al HTML
 */
function applyApaTransformations(html) {
  let processed = html;
  
  // Convertir --- (hr) en saltos de página
  processed = processed.replace(/<hr\s*\/?>/gi, '<div class="page-break"></div>');
  
  // Optimizar saltos de página para evitar blancos innecesarios
  processed = optimizePageBreaks(processed);
  
  // Detectar y formatear secciones especiales de tesis
  processed = processThesisSections(processed);
  
  // Aplicar clases APA a encabezados
  processed = processed.replace(/<h1>/g, '<h1 class="apa-level-1">');
  processed = processed.replace(/<h2>/g, '<h2 class="apa-level-2">');
  processed = processed.replace(/<h3>/g, '<h3 class="apa-level-3">');
  processed = processed.replace(/<h4>/g, '<h4 class="apa-level-4">');
  processed = processed.replace(/<h5>/g, '<h5 class="apa-level-5">');
  
  // Procesar blockquotes
  processed = processed.replace(/<blockquote>/g, '<blockquote class="citation-long">');
  
  // Procesar referencias
  processed = processed.replace(
    /(<h[12]>Referencias<\/h[12]>)([\s\S]*?)(?=<h[12]|$)/gi,
    (match, heading, content) => {
      const wrappedContent = content.replace(/<p>/g, '<p class="reference-item">').trim();
      return `<div class="references">${heading}${wrappedContent}</div>`;
    }
  );
  
  return processed;
}

/**
 * Detecta y formatea secciones especiales de tesis
 */
function processThesisSections(html) {
  let processed = html;
  
  // Detectar portada de tesis (primer H1 seguido de párrafos con autores/asesores)
  processed = processed.replace(
    /(<h1[^>]*>)([\s\S]*?)(<\/h1>)([\s\S]*?)(?=<div class="page-break"><\/div>|<h2)/i,
    (match, h1Open, h1Content, h1Close, afterH1) => {
      // Solo aplicar si detectamos patrones de tesis
      if (/\*\*Autor|Universidad|Maestría|Magíster|Doctorado/i.test(afterH1)) {
        return `<div class="thesis-title-page">${h1Open}${h1Content}${h1Close}${afterH1}</div>`;
      }
      return match;
    }
  );
  
  // Detectar y marcar Dedicatoria
  processed = processed.replace(
    /<h2([^>]*)>Dedicatoria<\/h2>([\s\S]*?)(?=<div class="page-break"><\/div>)/gi,
    '<div class="dedication-page"><h2$1>Dedicatoria</h2>$2</div>'
  );
  
  // Detectar y marcar Agradecimientos
  processed = processed.replace(
    /<h2([^>]*)>Agradecimientos<\/h2>([\s\S]*?)(?=<div class="page-break"><\/div>)/gi,
    '<div class="acknowledgments-page"><h2$1>Agradecimientos</h2>$2</div>'
  );
  
  // Detectar y marcar Tabla de Contenido
  processed = processed.replace(
    /<h2([^>]*)>Tabla de Contenido<\/h2>([\s\S]*?)(?=<div class="page-break"><\/div>)/gi,
    '<div class="table-of-contents"><h2$1>Tabla de Contenido</h2>$2</div>'
  );
  
  // Detectar y marcar Índice de Figuras
  processed = processed.replace(
    /<h2([^>]*)>(?:Índice de Figuras|Lista de Figuras)<\/h2>([\s\S]*?)(?=<div class="page-break"><\/div>)/gi,
    '<div class="list-of-figures"><h2$1>Índice de Figuras</h2>$2</div>'
  );
  
  // Detectar y marcar Índice de Tablas
  processed = processed.replace(
    /<h2([^>]*)>(?:Índice de Tablas|Lista de Tablas)<\/h2>([\s\S]*?)(?=<div class="page-break"><\/div>)/gi,
    '<div class="list-of-tables"><h2$1>Índice de Tablas</h2>$2</div>'
  );
  
  // Detectar y marcar Índice de Anexos
  processed = processed.replace(
    /<h2([^>]*)>(?:Índice de Anexos|Lista de Anexos)<\/h2>([\s\S]*?)(?=<div class="page-break"><\/div>)/gi,
    '<div class="list-of-annexes"><h2$1>Índice de Anexos</h2>$2</div>'
  );
  
  return processed;
}

/**
 * Crea la portada APA
 */
function createTitlePage(metadata) {
  if (!metadata.title) return '';
  
  return `
    <div class="title-page">
      <div class="title">${metadata.title || ''}</div>
      <div class="author">${metadata.author || ''}</div>
      <div class="affiliation">${metadata.affiliation || ''}</div>
      <div class="course">${metadata.course || ''}</div>
      <div class="instructor">${metadata.instructor || ''}</div>
      <div class="date">${metadata.date || new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
    </div>
  `;
}

/**
 * Crea el abstract
 */
function createAbstract(metadata) {
  if (!metadata.abstract) return '';
  
  const keywords = metadata.keywords 
    ? `<p class="keywords"><strong>Palabras clave:</strong> ${metadata.keywords}</p>`
    : '';
  
  return `
    <div class="abstract">
      <h1>Resumen</h1>
      <p class="no-indent">${metadata.abstract}</p>
      ${keywords}
    </div>
  `;
}

/**
 * Genera el HTML completo del documento
 */
/**
 * Genera el HTML completo del documento
 * @param {string} markdownPath - Ruta al archivo Markdown
 * @param {string} styleName - Nombre del estilo (apa, ieee, vancouver, etc.)
 */
async function generateHTML(markdownPath, styleName = 'apa') {
  const markdown = await fs.readFile(markdownPath, 'utf-8');
  const { metadata, content } = extractMetadata(markdown);
  
  // Obtener información del estilo
  const styleInfo = getStyleInfo(styleName);
  console.log(`📐 Aplicando formato: ${styleInfo.fullName}`);
  
  // Convertir Markdown a HTML
  let html = marked.parse(content);
  
  // Cargar procesador específico del estilo
  const processor = await loadStyleProcessor(styleName);
  
  if (processor && processor.processIEEEDocument && styleName === 'ieee') {
    // Procesamiento IEEE con referencias numeradas
    html = processor.processIEEEDocument(html, markdown);
  } else if (processor && processor.processVancouverDocument && styleName === 'vancouver') {
    // Procesamiento Vancouver con referencias numeradas médicas
    html = processor.processVancouverDocument(html, markdown);
  } else if (processor && processor.processMLADocument && styleName === 'mla') {
    // Procesamiento MLA con Works Cited
    html = processor.processMLADocument(html, markdown);
  } else if (processor && processor.processChicagoDocument && styleName === 'chicago') {
    // Procesamiento Chicago con notas al pie
    html = processor.processChicagoDocument(html, markdown);
  } else if (processor && processor.processHarvardDocument && styleName === 'harvard') {
    // Procesamiento Harvard con citas autor-año
    html = processor.processHarvardDocument(html, markdown);
  } else if (processor && processor.processAMADocument && styleName === 'ama') {
    // Procesamiento AMA con superíndice numérico
    html = processor.processAMADocument(html, markdown);
  } else {
    // Procesamiento APA por defecto
    html = applyApaTransformations(html);
    
    // Crear secciones especiales para APA
    const titlePage = createTitlePage(metadata);
    const abstract = createAbstract(metadata);
    
    // Agregar título y abstract al inicio del contenido
    if (titlePage) html = titlePage + html;
    if (abstract) html = abstract + html;
  }
  
  // Leer estilos CSS correspondientes
  const cssPath = getStyleCSSPath(styleName);
  const css = await fs.readFile(cssPath, 'utf-8');
  
  // Construir documento HTML completo
  const fullHTML = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>${metadata.title || 'Documento Académico'}</title>
  <style>${css}</style>
</head>
<body>
  ${html}
</body>
</html>
  `;
  
  return { html: fullHTML, metadata, style: styleName };
}

/**
 * Genera PDF usando Puppeteer
 * @param {string} markdownPath - Ruta al archivo Markdown
 * @param {string} outputPath - Ruta de salida del PDF (opcional)
 * @param {string} styleName - Nombre del estilo (apa, ieee, etc.)
 */
async function generatePDF(markdownPath, outputPath = null, styleName = 'apa') {
  console.log(`📄 Procesando: ${markdownPath}`);
  
  // Generar HTML
  const { html, metadata, style } = await generateHTML(markdownPath, styleName);
  
  // Determinar ruta de salida
  if (!outputPath) {
    const baseName = path.basename(markdownPath, path.extname(markdownPath));
    outputPath = path.join(path.dirname(markdownPath), `${baseName}.pdf`);
  }
  
  console.log(`🚀 Generando PDF...`);
  
  // Lanzar navegador
  const browser = await puppeteer.launch({
    headless: 'new'
  });
  
  try {
    const page = await browser.newPage();
    
    // Configurar contenido
    await page.setContent(html, {
      waitUntil: 'networkidle0'
    });
    
    // Generar PDF con configuración APA
    await page.pdf({
      path: outputPath,
      format: 'Letter',
      margin: {
        top: '2.54cm',
        right: '2.54cm',
        bottom: '2.54cm',
        left: '2.54cm'
      },
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: `
        <div style="font-size: 12pt; width: 100%; padding: 0 2.54cm; display: flex; justify-content: space-between;">
          <span style="text-transform: uppercase;">${metadata.runningHead || ''}</span>
          <span class="pageNumber"></span>
        </div>
      `,
      footerTemplate: '<div></div>'
    });
    
    console.log(`✅ PDF generado exitosamente: ${outputPath}`);
    
    // Calcular estadísticas
    const stats = await fs.stat(outputPath);
    console.log(`📊 Tamaño: ${(stats.size / 1024).toFixed(2)} KB`);
    
  } finally {
    await browser.close();
  }
  
  return outputPath;
}

/**
 * Función principal
 */
async function main() {
  const args = process.argv.slice(2);
  
  // Parsear argumentos
  let inputPath = null;
  let outputPath = null;
  let styleName = getDefaultStyle();
  
  // Comando de ayuda
  if (args.includes('--help') || args.includes('-h')) {
    printStylesHelp();
    return;
  }
  
  // Parsear argumentos
  for (const arg of args) {
    if (arg.startsWith('--style=')) {
      styleName = arg.split('=')[1];
    } else if (!inputPath) {
      inputPath = path.resolve(arg);
    } else if (!outputPath) {
      outputPath = path.resolve(arg);
    }
  }
  
  if (!inputPath) {
    console.log(`
🎓 Multi-Style Academic Document Generator

Uso:
  npm run build <archivo.md> [salida.pdf] [--style=<estilo>]
  npm run build --help

Ejemplos:
  npm run build ejemplos/ejemplo.md
  npm run build ejemplos/ejemplo.md --style=ieee
  npm run build ejemplos/ejemplo.md output/documento.pdf --style=vancouver

Estilos disponibles: ${Object.keys(SUPPORTED_STYLES).join(', ')}
Estilo por defecto: APA

Para ver lista completa de estilos: npm run build --help
    `);
    return;
  }
  
  try {
    // Verificar que el archivo existe
    await fs.access(inputPath);
    
    // Generar PDF con el estilo especificado
    await generatePDF(inputPath, outputPath, styleName);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// Ejecutar si se llama directamente
if (process.argv[1] && process.argv[1].endsWith('build.js')) {
  main();
}

export { generatePDF, generateHTML, extractMetadata };
