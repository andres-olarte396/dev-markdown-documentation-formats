/**
 * Script de impresión APA 7
 * Inyecta estilos de impresión y configura el documento para PDF
 */

// Configuración por defecto (inline para evitar imports en browser)
const defaultConfig = {
  layout: {
    page: { size: "Letter", orientation: "portrait" },
    margins: { top: "2.54cm", right: "2.54cm", bottom: "2.54cm", left: "2.54cm" }
  },
  style: {
    fonts: { bodyFont: "'Times New Roman', serif" },
    fontSizes: { body: "12pt" }
  },
  print: { colorMode: "full" }
};

/**
 * Inyecta estilos de impresión según configuración APA
 * @param {object} customConfig - Configuración personalizada (opcional)
 */
export function injectApaPrintStyles(customConfig = null) {
  const cfg = customConfig || defaultConfig;
  const style = document.createElement("style");
  style.type = "text/css";
  style.media = "print";

  style.innerHTML = `
    @page {
      size: ${cfg.layout.page.size};
      margin: ${cfg.layout.margins.top} 
              ${cfg.layout.margins.right} 
              ${cfg.layout.margins.bottom} 
              ${cfg.layout.margins.left};
    }

    /* Configuración del encabezado */
    @page {
      @top-left {
        content: string(running-head);
        font-family: ${cfg.style.fonts.bodyFont};
        font-size: ${cfg.style.fontSizes.body};
      }
      @top-right {
        content: counter(page);
        font-family: ${cfg.style.fonts.bodyFont};
        font-size: ${cfg.style.fontSizes.body};
      }
    }

    /* Primera página */
    @page :first {
      @top-left {
        content: string(running-head-first);
      }
    }

    body {
      margin: 0;
      padding: 0;
    }

    /* Evitar saltos de página no deseados */
    h1, h2, h3, h4, h5, h6 {
      page-break-after: avoid;
      page-break-inside: avoid;
    }

    table, figure, .no-break {
      page-break-inside: avoid;
    }

    /* Forzar saltos de página */
    .page-break,
    .title-page,
    .abstract {
      page-break-after: always;
    }

    /* Ocultar elementos no imprimibles */
    .no-print {
      display: none !important;
    }

    /* Asegurar colores en impresión si está configurado */
    ${cfg.print.colorMode === 'full' ? `
    * {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    ` : ''}
  `;

  document.head.appendChild(style);
}

/**
 * Prepara el documento para impresión
 * Aplica configuraciones finales antes de generar PDF
 */
export function prepareForPrint() {
  // Inyectar estilos de impresión
  injectApaPrintStyles();
  
  // Configurar strings para encabezados
  setupRunningHeads();
  
  // Ajustar imágenes para impresión
  optimizeImages();
  
  // Configurar tablas para impresión
  optimizeTables();
}

/**
 * Configura los encabezados (running heads) para impresión
 */
function setupRunningHeads() {
  const runningHead = document.querySelector('[data-running-head]');
  if (runningHead) {
    const text = runningHead.getAttribute('data-running-head');
    const style = document.createElement('style');
    style.innerHTML = `
      .running-head {
        string-set: running-head "${text.toUpperCase()}";
      }
      .running-head-first {
        string-set: running-head-first "Running head: ${text.toUpperCase()}";
      }
    `;
    document.head.appendChild(style);
  }
}

/**
 * Optimiza imágenes para impresión
 */
function optimizeImages() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    // Asegurar que las imágenes no se pixelen
    img.style.imageRendering = 'high-quality';
    
    // Limitar ancho máximo
    if (!img.style.maxWidth) {
      img.style.maxWidth = '100%';
    }
    
    // Altura automática para mantener proporción
    if (!img.style.height) {
      img.style.height = 'auto';
    }
  });
}

/**
 * Optimiza tablas para impresión
 */
function optimizeTables() {
  const tables = document.querySelectorAll('table');
  tables.forEach(table => {
    // Evitar que las tablas se rompan entre páginas
    table.style.pageBreakInside = 'avoid';
    
    // Repetir encabezados de tabla en cada página
    const thead = table.querySelector('thead');
    if (thead) {
      thead.style.display = 'table-header-group';
    }
  });
}

/**
 * Abre el diálogo de impresión del navegador
 */
export function openPrintDialog() {
  prepareForPrint();
  
  // Pequeño delay para asegurar que los estilos se apliquen
  setTimeout(() => {
    window.print();
  }, 100);
}

/**
 * Genera PDF programáticamente (requiere puppeteer u otra herramienta)
 * Esta es una función placeholder para integración con Node.js
 * @param {string} outputPath - Ruta donde guardar el PDF
 * @param {object} options - Opciones adicionales
 */
export async function generatePDF(outputPath, options = {}) {
  console.warn('generatePDF requiere ejecutarse en entorno Node.js con puppeteer');
  
  // Esta función debe ser llamada desde un script de Node.js
  // Ver build.js para la implementación completa
  
  return {
    success: false,
    message: 'Usa el script build.js en Node.js para generar PDFs',
    browser: 'Alternativamente, usa Ctrl+P / Cmd+P para imprimir a PDF'
  };
}

/**
 * Calcula y muestra estadísticas del documento
 * Útil para verificar cumplimiento de requisitos de longitud
 */
export function calculateDocumentStats() {
  const text = document.body.innerText;
  
  // Contar palabras
  const words = text.trim().split(/\s+/).length;
  
  // Contar párrafos
  const paragraphs = document.querySelectorAll('p').length;
  
  // Contar páginas aproximadas (basado en 250 palabras por página)
  const estimatedPages = Math.ceil(words / 250);
  
  // Contar referencias
  const references = document.querySelectorAll('.references .reference-item').length;
  
  return {
    words,
    paragraphs,
    estimatedPages,
    references,
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/g, '').length
  };
}

/**
 * Muestra estadísticas del documento en consola
 */
export function showDocumentStats() {
  const stats = calculateDocumentStats();
  
  console.log('📊 Estadísticas del documento APA:');
  console.log(`   Palabras: ${stats.words}`);
  console.log(`   Párrafos: ${stats.paragraphs}`);
  console.log(`   Páginas estimadas: ${stats.estimatedPages}`);
  console.log(`   Referencias: ${stats.references}`);
  console.log(`   Caracteres (con espacios): ${stats.characters}`);
  console.log(`   Caracteres (sin espacios): ${stats.charactersNoSpaces}`);
  
  return stats;
}

/**
 * Valida que el documento cumple con requisitos básicos APA
 */
export function validateApaCompliance() {
  const issues = [];
  
  // Verificar presencia de título
  const titlePage = document.querySelector('.title-page');
  if (!titlePage) {
    issues.push('⚠️ Falta página de título');
  }
  
  // Verificar presencia de referencias
  const references = document.querySelector('.references');
  if (!references) {
    issues.push('⚠️ Falta sección de referencias');
  }
  
  // Verificar uso de encabezados APA
  const apaHeadings = document.querySelectorAll('[class*="apa-level-"]');
  if (apaHeadings.length === 0) {
    issues.push('ℹ️ No se detectaron encabezados con niveles APA');
  }
  
  // Verificar tipografía
  const bodyFont = window.getComputedStyle(document.body).fontFamily;
  if (!bodyFont.includes('Times New Roman')) {
    issues.push('⚠️ Tipografía no es Times New Roman');
  }
  
  if (issues.length === 0) {
    console.log('✅ Documento cumple con requisitos básicos APA 7');
    return true;
  } else {
    console.warn('❌ Problemas detectados:');
    issues.forEach(issue => console.warn(issue));
    return false;
  }
}

// Exportar todo como objeto para facilitar importación
export default {
  injectApaPrintStyles,
  prepareForPrint,
  openPrintDialog,
  generatePDF,
  calculateDocumentStats,
  showDocumentStats,
  validateApaCompliance
};
