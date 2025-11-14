/**
 * Procesador de formato AMA (American Medical Association)
 * Sistema de referencias numeradas con superíndice para medicina clínica
 */

/**
 * Extrae referencias del documento
 */
function extractReferences(html) {
  const refMap = new Map();
  let refCounter = 1;
  
  const citationRegex = /\[([A-Z][a-z]+\d{4}[a-z]?)\]/g;
  
  let match;
  while ((match = citationRegex.exec(html)) !== null) {
    const refKey = match[1];
    if (!refMap.has(refKey)) {
      refMap.set(refKey, refCounter++);
    }
  }
  
  return refMap;
}

/**
 * Procesa referencias
 */
function processReferences(markdown, refMap) {
  const references = [];
  
  const refSectionRegex = /##?\s+References?\s*\n([\s\S]*?)(?=\n##|\n---|\Z)/i;
  const match = markdown.match(refSectionRegex);
  
  if (!match) {
    return references;
  }
  
  const refSection = match[1];
  const refLines = refSection.split('\n').filter(line => line.trim());
  
  for (const line of refLines) {
    const refMatch = line.match(/^\[([A-Z][a-z]+\d{4}[a-z]?)\]\s+(.+)$/);
    if (refMatch) {
      const key = refMatch[1];
      const text = refMatch[2];
      const number = refMap.get(key);
      
      if (number) {
        references.push({ number, key, text });
      }
    }
  }
  
  references.sort((a, b) => a.number - b.number);
  
  return references;
}

/**
 * Genera HTML de referencias
 */
function generateReferencesHTML(references) {
  if (references.length === 0) {
    return '';
  }
  
  let html = '<div class="references">\n';
  html += '  <h2 class="references-title">References</h2>\n';
  html += '  <ol class="reference-list">\n';
  
  for (const ref of references) {
    html += `    <li value="${ref.number}">${ref.text}</li>\n`;
  }
  
  html += '  </ol>\n';
  html += '</div>\n';
  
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
 * Convierte referencias a superíndice numérico (estilo AMA)
 */
function convertToSuperscript(html, refMap) {
  let result = html;
  
  // Reemplazar cada referencia con superíndice
  for (const [key, number] of refMap.entries()) {
    const regex = new RegExp(`\\[${key}\\]`, 'g');
    result = result.replace(regex, `<sup>${number}</sup>`);
  }
  
  // Procesar citas consecutivas: <sup>1</sup><sup>2</sup> → <sup>1,2</sup>
  result = result.replace(/<\/sup><sup>/g, ',');
  
  return result;
}

/**
 * Procesa el documento completo con formato AMA
 */
export function processAMADocument(html, markdown) {
  console.log('⚕️ Procesando documento con formato AMA...');
  
  // 1. Extraer referencias
  const refMap = extractReferences(html);
  console.log(`   Encontradas ${refMap.size} referencias únicas`);
  
  // 2. Convertir a superíndice
  html = convertToSuperscript(html, refMap);
  
  // 3. Procesar sección de referencias
  const references = processReferences(markdown, refMap);
  
  // 4. Eliminar sección antigua
  html = html.replace(/<h2[^>]*>References?<\/h2>[\s\S]*?(?=<h[12]|$)/i, '');
  
  // 5. Procesar tablas
  html = processTables(html);
  
  // 6. Procesar figuras
  html = processFigures(html);
  
  // 7. Generar nueva sección de referencias
  const referencesHTML = generateReferencesHTML(references);
  html += referencesHTML;
  
  console.log('✅ Documento AMA procesado');
  
  return html;
}

export default {
  processAMADocument
};
