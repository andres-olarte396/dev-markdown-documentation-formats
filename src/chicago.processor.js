/**
 * Procesador de formato Chicago (Chicago Manual of Style)
 * Sistema de notas al pie y bibliografía
 */

/**
 * Procesa notas al pie en formato Chicago
 * Convierte [Author2023] en superíndice numérico
 */
function processFootnotes(html) {
  let result = html;
  let noteCounter = 1;
  const noteMap = new Map();
  
  // Encontrar todas las citas y convertirlas en notas al pie
  const citationRegex = /\[([A-Z][a-z]+\d{4}[a-z]?)\]/g;
  
  let match;
  while ((match = citationRegex.exec(html)) !== null) {
    const refKey = match[1];
    if (!noteMap.has(refKey)) {
      noteMap.set(refKey, noteCounter++);
    }
  }
  
  // Reemplazar citas con superíndice
  for (const [key, number] of noteMap.entries()) {
    const regex = new RegExp(`\\[${key}\\]`, 'g');
    result = result.replace(regex, `<sup class="footnote-marker">${number}</sup>`);
  }
  
  return result;
}

/**
 * Cambia título de References a Bibliography
 */
function processBibliography(html) {
  html = html.replace(/<h2[^>]*>References?<\/h2>/gi, '<h2 class="bibliography-title">Bibliography</h2>');
  return html;
}

/**
 * Procesa tablas
 */
function processTables(html) {
  let result = html;
  let tableCounter = 1;
  
  result = result.replace(/<table>/gi, (match) => {
    const caption = `<caption>Table ${tableCounter}</caption>`;
    tableCounter++;
    return `<div class="table-wrapper"><table>\n${caption}`;
  });
  
  result = result.replace(/<\/table>/gi, '</table></div>');
  
  return result;
}

/**
 * Procesa figuras
 */
function processFigures(html) {
  let result = html;
  let figureCounter = 1;
  
  result = result.replace(/<img\s+([^>]*?)alt="([^"]*)"([^>]*?)>/gi, (match, before, alt, after) => {
    const caption = alt || `Figure ${figureCounter}`;
    const figure = `<figure class="figure-wrapper">
  <img ${before}alt="${alt}"${after}>
  <figcaption>Figure ${figureCounter}. ${caption}</figcaption>
</figure>`;
    figureCounter++;
    return figure;
  });
  
  return result;
}

/**
 * Procesa el documento completo con formato Chicago
 */
export function processChicagoDocument(html, markdown) {
  console.log('📖 Procesando documento con formato Chicago...');
  
  // 1. Procesar notas al pie
  html = processFootnotes(html);
  
  // 2. Procesar bibliografía
  html = processBibliography(html);
  
  // 3. Procesar tablas y figuras
  html = processTables(html);
  html = processFigures(html);
  
  console.log('✅ Documento Chicago procesado');
  
  return html;
}

export default {
  processChicagoDocument
};
