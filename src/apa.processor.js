/**
 * Procesador APA 7
 * Transforma HTML generado desde Markdown para cumplir con niveles APA
 */

/**
 * Convierte separadores --- en saltos de página
 * @param {string} html - HTML generado desde Markdown
 * @returns {string} HTML con saltos de página
 */
export function convertPageBreaks(html) {
  // Marked convierte --- en <hr>, lo convertimos a salto de página
  return html.replace(/<hr\s*\/?>/gi, '<div class="page-break"></div>');
}

/**
 * Optimiza saltos de página para evitar páginas en blanco innecesarias
 * @param {string} html - HTML con page-breaks
 * @returns {string} HTML optimizado
 */
export function optimizePageBreaks(html) {
  let processed = html;
  
  // Agregar separador sutil antes de page-breaks para mejor control de flujo
  // Evita páginas en blanco al asegurar mejor distribución del contenido
  processed = processed.replace(
    /(<\/(?:div|p|ul|ol)>)\s*(<div class="page-break"><\/div>)/g,
    '$1<div class="page-filler"></div>$2'
  );
  
  return processed;
}

/**
 * Detecta y formatea secciones especiales de tesis/trabajos de grado
 * @param {string} html - HTML generado desde Markdown
 * @returns {string} HTML con secciones especiales formateadas
 */
export function processThesisSections(html) {
  let processed = html;
  
  // Detectar portada de tesis (primer H1 seguido de párrafos con autores/asesores)
  // Se aplica solo si hay contenido institucional característico
  processed = processed.replace(
    /(<h1[^>]*>)([\s\S]*?)(<\/h1>)([\s\S]*?)(?=<div class="page-break"><\/div>|<h2)/i,
    (match, h1Open, h1Content, h1Close, afterH1) => {
      // Solo aplicar si detectamos patrones de tesis (Autoras, Asesora, Universidad, etc.)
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
 * Aplica clases APA a los encabezados según su nivel
 * @param {string} html - HTML generado desde Markdown
 * @returns {string} HTML con clases APA aplicadas
 */
export function applyApaHeadings(html) {
  let processed = html;
  
  // Nivel 1. Centrado, Negrita
  processed = processed.replace(/<h1>/g, '<h1 class="apa-level-1">');
  
  // Nivel 2: Alineado izquierda, Negrita
  processed = processed.replace(/<h2>/g, '<h2 class="apa-level-2">');
  
  // Nivel 3: Alineado izquierda, Negrita, Cursiva
  processed = processed.replace(/<h3>/g, '<h3 class="apa-level-3">');
  
  // Nivel 4: Sangrado, Negrita
  processed = processed.replace(/<h4>/g, '<h4 class="apa-level-4">');
  
  // Nivel 5: Sangrado, Negrita, Cursiva
  processed = processed.replace(/<h5>/g, '<h5 class="apa-level-5">');
  
  return processed;
}

/**
 * Procesa citas largas (más de 40 palabras)
 * @param {string} html - HTML con blockquotes
 * @returns {string} HTML con citas largas formateadas según APA
 */
export function processLongQuotes(html) {
  return html.replace(/<blockquote>/g, '<blockquote class="citation-long">');
}

/**
 * Formatea la sección de referencias con sangría francesa
 * @param {string} html - HTML con referencias
 * @returns {string} HTML con referencias formateadas según APA
 */
export function formatReferences(html) {
  // Buscar sección de referencias (puede estar como h1 o h2)
  let processed = html.replace(
    /(<h[12]>Referencias<\/h[12]>)([\s\S]*?)(?=<h[12]|$)/gi,
    (match, heading, content) => {
      // Envolver en div.references
      const wrappedContent = content
        .replace(/<p>/g, '<p class="reference-item">')
        .trim();
      return `<div class="references">${heading}${wrappedContent}</div>`;
    }
  );
  
  return processed;
}

/**
 * Procesa la portada del documento
 * @param {string} html - HTML del documento
 * @param {object} metadata - Metadatos del documento (título, autor, etc.)
 * @returns {string} HTML con portada APA
 */
export function createTitlePage(metadata = {}) {
  const {
    title = '',
    author = '',
    affiliation = '',
    course = '',
    instructor = '',
    date = new Date().toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  } = metadata;
  
  return `
    <div class="title-page">
      <div class="title">${title}</div>
      <div class="author">${author}</div>
      <div class="affiliation">${affiliation}</div>
      <div class="course">${course}</div>
      <div class="instructor">${instructor}</div>
      <div class="date">${date}</div>
    </div>
  `;
}

/**
 * Crea el resumen (abstract) según formato APA
 * @param {string} abstractText - Texto del resumen
 * @param {string[]} keywords - Palabras clave
 * @returns {string} HTML del resumen formateado
 */
export function createAbstract(abstractText, keywords = []) {
  const keywordsHtml = keywords.length > 0 
    ? `<p class="keywords"><strong>Palabras clave:</strong> ${keywords.join(', ')}</p>`
    : '';
    
  return `
    <div class="abstract">
      <h1>Resumen</h1>
      <p class="no-indent">${abstractText}</p>
      ${keywordsHtml}
    </div>
  `;
}

/**
 * Aplica formato APA a tablas
 * @param {string} html - HTML con tablas
 * @returns {string} HTML con tablas formateadas según APA
 */
export function formatTables(html) {
  // Las tablas en APA tienen bordes específicos
  return html.replace(/<table>/g, '<table class="apa-table">');
}

/**
 * Procesa todo el documento aplicando transformaciones APA
 * @param {string} html - HTML generado desde Markdown
 * @param {object} options - Opciones de procesamiento
 * @returns {string} HTML completamente procesado según APA
 */
export function processApaDocument(html, options = {}) {
  let processed = html;
  
  // Aplicar transformaciones en orden
  processed = convertPageBreaks(processed);      // Convertir --- en saltos de página
  processed = optimizePageBreaks(processed);     // Optimizar distribución de páginas
  processed = processThesisSections(processed);  // Detectar secciones especiales de tesis
  processed = applyApaHeadings(processed);
  processed = processLongQuotes(processed);
  processed = formatReferences(processed);
  processed = formatTables(processed);
  
  // Agregar portada si se proporcionan metadatos
  if (options.metadata) {
    const titlePage = createTitlePage(options.metadata);
    processed = titlePage + processed;
  }
  
  // Agregar resumen si se proporciona
  if (options.abstract) {
    const abstractSection = createAbstract(options.abstract.text, options.abstract.keywords);
    processed = processed.replace(
      /(<div class="title-page">[\s\S]*?<\/div>)/,
      `$1${abstractSection}`
    );
  }
  
  return processed;
}

/**
 * Extrae metadatos del frontmatter YAML en Markdown
 * @param {string} markdown - Contenido Markdown con frontmatter
 * @returns {object} Metadatos extraídos
 */
export function extractMetadata(markdown) {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
  const match = markdown.match(frontmatterRegex);
  
  if (!match) return {};
  
  const frontmatter = match[1];
  const metadata = {};
  
  frontmatter.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split(':');
    if (key && valueParts.length > 0) {
      const value = valueParts.join(':').trim();
      metadata[key.trim()] = value.replace(/^['"]|['"]$/g, '');
    }
  });
  
  return metadata;
}

/**
 * Agrega números de página
 * @param {HTMLElement} container - Contenedor del documento
 */
export function addPageNumbers(container) {
  const pages = container.querySelectorAll('.page');
  pages.forEach((page, index) => {
    const pageNum = document.createElement('div');
    pageNum.className = 'page-number';
    pageNum.textContent = index + 1;
    page.appendChild(pageNum);
  });
}

/**
 * Agrega running head (encabezado corto)
 * @param {HTMLElement} container - Contenedor del documento
 * @param {string} runningHead - Texto del encabezado corto
 */
export function addRunningHead(container, runningHead) {
  if (!runningHead) return;
  
  const pages = container.querySelectorAll('.page');
  pages.forEach((page, index) => {
    const header = document.createElement('div');
    header.className = 'running-head';
    // Primera página profesional incluye "Running head:"
    header.textContent = index === 0 
      ? `Running head: ${runningHead.toUpperCase()}`
      : runningHead.toUpperCase();
    page.insertBefore(header, page.firstChild);
  });
}
