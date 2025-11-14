/**
 * Procesador de formato Harvard
 * Sistema de citación autor-año para ciencias y negocios
 */

/**
 * Procesa citas en formato Harvard (Autor Año)
 */
function processHarvardCitations(html) {
  // Harvard usa (Autor Año) - similar a APA
  // Las citas ya vienen en el formato correcto del Markdown
  
  // Convertir [Author2023] a (Author 2023)
  html = html.replace(/\[([A-Z][a-z]+)(\d{4}[a-z]?)\]/g, '($1 $2)');
  
  return html;
}

/**
 * Procesa referencias en orden alfabético
 */
function processHarvardReferences(html) {
  // Cambiar título si es necesario
  html = html.replace(/<h2[^>]*>Works Cited<\/h2>/gi, '<h2>References</h2>');
  
  return html;
}

/**
 * Procesa tablas Harvard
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
 * Procesa figuras Harvard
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
 * Procesa encabezados con numeración
 */
function processNumberedHeadings(html) {
  let h1Counter = 0;
  let h2Counter = 0;
  
  html = html.replace(/<h1>/g, () => {
    h1Counter++;
    h2Counter = 0;
    return `<h1><span class="heading-number">${h1Counter}.</span> `;
  });
  
  html = html.replace(/<h2>/g, () => {
    h2Counter++;
    return `<h2><span class="heading-number">${h1Counter}.${h2Counter}</span> `;
  });
  
  return html;
}

/**
 * Procesa el documento completo con formato Harvard
 */
export function processHarvardDocument(html, markdown) {
  console.log('🎓 Procesando documento con formato Harvard...');
  
  // 1. Procesar citas
  html = processHarvardCitations(html);
  
  // 2. Procesar referencias
  html = processHarvardReferences(html);
  
  // 3. Procesar encabezados numerados
  html = processNumberedHeadings(html);
  
  // 4. Procesar tablas
  html = processTables(html);
  
  // 5. Procesar figuras
  html = processFigures(html);
  
  console.log('✅ Documento Harvard procesado');
  
  return html;
}

export default {
  processHarvardDocument
};
