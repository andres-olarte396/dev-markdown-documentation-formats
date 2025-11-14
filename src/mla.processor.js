/**
 * Procesador de formato MLA (Modern Language Association)
 * Transforma documentos Markdown a formato MLA para literatura y humanidades
 */

/**
 * Procesa referencias en formato MLA
 * Formato: (Autor página) en el texto
 * Works Cited alfabéticamente al final
 */
function processMLAReferences(html, markdown) {
  // MLA usa citas en texto (Autor página)
  // Las referencias ya están en el Markdown en formato correcto
  
  // Cambiar título de References a Works Cited
  html = html.replace(/<h2[^>]*>References?<\/h2>/gi, '<h2>Works Cited</h2>');
  
  return html;
}

/**
 * Procesa el encabezado MLA (apellido + número de página en esquina superior derecha)
 */
function processMLAHeader(html, metadata) {
  // MLA requiere apellido + número de página en esquina superior derecha
  // Esto se maneja mejor en el CSS
  
  if (metadata && metadata.authors) {
    const firstName = metadata.authors.split(',')[0].trim();
    const lastName = firstName.split(' ').pop();
    html = html.replace('<body>', `<body data-author-lastname="${lastName}">`);
  }
  
  return html;
}

/**
 * Procesa tablas con formato MLA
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
 * Procesa figuras con formato MLA
 */
function processFigures(html) {
  let result = html;
  let figureCounter = 1;
  
  result = result.replace(/<img\s+([^>]*?)alt="([^"]*)"([^>]*?)>/gi, (match, before, alt, after) => {
    const caption = alt || `Figure ${figureCounter}`;
    const figure = `<figure class="figure-wrapper">
  <img ${before}alt="${alt}"${after}>
  <figcaption>Fig. ${figureCounter}. ${caption}</figcaption>
</figure>`;
    figureCounter++;
    return figure;
  });
  
  return result;
}

/**
 * Procesa el documento completo con formato MLA
 */
export function processMLADocument(html, markdown) {
  console.log('📚 Procesando documento con formato MLA...');
  
  // 1. Procesar referencias
  html = processMLAReferences(html, markdown);
  
  // 2. Procesar encabezado
  // html = processMLAHeader(html, metadata);
  
  // 3. Procesar tablas
  html = processTables(html);
  
  // 4. Procesar figuras
  html = processFigures(html);
  
  console.log('✅ Documento MLA procesado');
  
  return html;
}

export default {
  processMLADocument
};
