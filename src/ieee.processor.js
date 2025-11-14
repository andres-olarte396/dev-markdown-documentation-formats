/**
 * Procesador IEEE para Markdown
 * Convierte Markdown a HTML con formato IEEE
 * Maneja referencias numeradas [1], numeración de secciones, y formato de dos columnas
 */

/**
 * Extrae referencias del texto y las numera
 */
export function extractReferences(html) {
  const references = [];
  const referenceMap = new Map();
  let counter = 1;
  
  // Expresión regular para detectar referencias en formato IEEE
  // Ejemplos: [Author2023], [Smith2022], etc.
  const refRegex = /\[([A-Z][a-zA-Z]+\d{4}[a-z]?)\]/g;
  
  // Extraer todas las referencias únicas en orden de aparición
  let match;
  while ((match = refRegex.exec(html)) !== null) {
    const refKey = match[1];
    if (!referenceMap.has(refKey)) {
      referenceMap.set(refKey, counter);
      references.push({ key: refKey, number: counter });
      counter++;
    }
  }
  
  return { references, referenceMap };
}

/**
 * Reemplaza referencias en el texto con números
 */
export function replaceReferencesWithNumbers(html, referenceMap) {
  // Reemplazar [Author2023] con [1]
  const refRegex = /\[([A-Z][a-zA-Z]+\d{4}[a-z]?)\]/g;
  
  return html.replace(refRegex, (match, refKey) => {
    const number = referenceMap.get(refKey);
    return number ? `<cite class="citation">${number}</cite>` : match;
  });
}

/**
 * Procesa la sección de referencias
 */
export function processReferences(markdown, referenceMap) {
  // Buscar sección de referencias en el markdown
  const referencesRegex = /##\s+References\s*\n([\s\S]+?)(?=\n##|\n#|$)/i;
  const match = markdown.match(referencesRegex);
  
  if (!match) {
    return null;
  }
  
  const referencesText = match[1];
  const lines = referencesText.split('\n').filter(line => line.trim());
  
  const processedReferences = [];
  
  lines.forEach(line => {
    // Detectar formato: [AuthorYear] Texto de la referencia
    const refMatch = line.match(/^\[([A-Z][a-zA-Z]+\d{4}[a-z]?)\]\s+(.+)$/);
    
    if (refMatch) {
      const refKey = refMatch[1];
      const refText = refMatch[2];
      const number = referenceMap.get(refKey);
      
      if (number) {
        processedReferences.push({
          number,
          key: refKey,
          text: refText
        });
      }
    }
  });
  
  // Ordenar por número
  processedReferences.sort((a, b) => a.number - b.number);
  
  return processedReferences;
}

/**
 * Genera HTML para la sección de referencias
 */
export function generateReferencesHTML(references) {
  if (!references || references.length === 0) {
    return '';
  }
  
  const items = references.map(ref => 
    `<li>${ref.text}</li>`
  ).join('\n    ');
  
  return `
<section class="references" id="references">
  <h2>References</h2>
  <ol class="reference-list">
    ${items}
  </ol>
</section>
  `.trim();
}

/**
 * Extrae metadatos del frontmatter YAML
 */
export function extractMetadata(markdown) {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
  const match = markdown.match(frontmatterRegex);
  
  if (!match) {
    return {};
  }
  
  const frontmatter = match[1];
  const metadata = {};
  
  frontmatter.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split(':');
    if (key && valueParts.length > 0) {
      const value = valueParts.join(':').trim();
      metadata[key.trim()] = value.replace(/^["']|["']$/g, '');
    }
  });
  
  return metadata;
}

/**
 * Genera HTML para el título y autores en formato IEEE
 */
export function generateTitleSection(metadata) {
  if (!metadata.title) {
    return '';
  }
  
  let html = `<h1 class="title">${metadata.title}</h1>\n`;
  
  if (metadata.author || metadata.authors) {
    const authors = metadata.authors || metadata.author;
    html += '<div class="author-info">\n';
    html += `  <div class="author-name">${authors}</div>\n`;
    
    if (metadata.affiliation) {
      html += `  <div class="author-affiliation">${metadata.affiliation}</div>\n`;
    }
    
    if (metadata.email) {
      html += `  <div class="author-email">${metadata.email}</div>\n`;
    }
    
    html += '</div>\n';
  }
  
  return html;
}

/**
 * Genera HTML para el abstract en formato IEEE
 */
export function generateAbstract(metadata) {
  if (!metadata.abstract) {
    return '';
  }
  
  let html = '<div class="abstract">\n';
  html += '  <div class="abstract-title">Abstract</div>\n';
  html += `  <div class="abstract-content">${metadata.abstract}</div>\n`;
  
  if (metadata.keywords) {
    const keywords = metadata.keywords.split(',').map(k => k.trim()).join(', ');
    html += `  <div class="index-terms"><strong>Index Terms</strong>${keywords}</div>\n`;
  }
  
  html += '</div>\n';
  
  return html;
}

/**
 * Procesa las ecuaciones y les agrega numeración
 */
export function processEquations(html) {
  let equationCounter = 1;
  
  // Detectar ecuaciones en bloques de código con lenguaje 'equation' o 'math'
  const equationRegex = /<pre><code class="language-(equation|math)">([\s\S]*?)<\/code><\/pre>/g;
  
  return html.replace(equationRegex, (match, lang, equation) => {
    const number = equationCounter++;
    return `
<div class="equation">
  <span class="equation-content">${equation.trim()}</span>
  <span class="equation-number">${number}</span>
</div>
    `.trim();
  });
}

/**
 * Agrega numeración automática a las figuras
 */
export function processFigures(html) {
  let figureCounter = 1;
  
  // Detectar tags <img> y envolverlas en <figure>
  const imgRegex = /<img\s+([^>]*?)alt="([^"]*)"([^>]*?)>/g;
  
  return html.replace(imgRegex, (match, before, alt, after) => {
    const number = figureCounter++;
    return `
<figure>
  <img ${before}alt="${alt}"${after}>
  <figcaption>${number}. ${alt}</figcaption>
</figure>
    `.trim();
  });
}

/**
 * Agrega numeración a las tablas en formato IEEE
 */
export function processTables(html) {
  let tableCounter = 1;
  
  // Detectar tablas y agregar caption en formato IEEE
  const tableRegex = /<table>([\s\S]*?)<\/table>/g;
  
  return html.replace(tableRegex, (match, content) => {
    const romanNumber = toRoman(tableCounter);
    tableCounter++;
    
    // Intentar extraer caption de un comentario antes de la tabla
    // <!-- caption: Title of the table -->
    const captionRegex = /<!--\s*caption:\s*(.+?)\s*-->/i;
    const captionMatch = content.match(captionRegex);
    const caption = captionMatch ? captionMatch[1] : 'Table Caption';
    
    return `
<div class="table-wrapper">
  <div class="table-caption">TABLE ${romanNumber}</div>
  <div class="table-caption-secondary">${caption}</div>
  <table>${content}</table>
</div>
    `.trim();
  });
}

/**
 * Convierte número a romano (para tablas IEEE)
 */
function toRoman(num) {
  const romanNumerals = [
    { value: 1000, numeral: 'M' },
    { value: 900, numeral: 'CM' },
    { value: 500, numeral: 'D' },
    { value: 400, numeral: 'CD' },
    { value: 100, numeral: 'C' },
    { value: 90, numeral: 'XC' },
    { value: 50, numeral: 'L' },
    { value: 40, numeral: 'XL' },
    { value: 10, numeral: 'X' },
    { value: 9, numeral: 'IX' },
    { value: 5, numeral: 'V' },
    { value: 4, numeral: 'IV' },
    { value: 1, numeral: 'I' }
  ];
  
  let result = '';
  
  for (const { value, numeral } of romanNumerals) {
    while (num >= value) {
      result += numeral;
      num -= value;
    }
  }
  
  return result;
}

/**
 * Función principal para procesar documento IEEE
 */
export function processIEEEDocument(html, markdown, options = {}) {
  const metadata = extractMetadata(markdown);
  
  // 1. Extraer y numerar referencias
  const { references, referenceMap } = extractReferences(html);
  
  // 2. Procesar referencias del markdown
  const processedReferences = processReferences(markdown, referenceMap);
  
  // 3. Reemplazar citas en el texto
  html = replaceReferencesWithNumbers(html, referenceMap);
  
  // 4. Procesar ecuaciones
  html = processEquations(html);
  
  // 5. Procesar figuras
  html = processFigures(html);
  
  // 6. Procesar tablas
  html = processTables(html);
  
  // 7. Generar HTML completo
  let finalHTML = '';
  
  // Título y autores
  finalHTML += generateTitleSection(metadata);
  
  // Abstract
  finalHTML += generateAbstract(metadata);
  
  // Contenido principal (remover sección de referencias si existe)
  const contentWithoutRefs = html.replace(/<h2[^>]*>References<\/h2>[\s\S]*?(?=<h2|$)/i, '');
  finalHTML += contentWithoutRefs;
  
  // Referencias al final
  if (processedReferences && processedReferences.length > 0) {
    finalHTML += '\n' + generateReferencesHTML(processedReferences);
  }
  
  return finalHTML;
}

/**
 * Exportaciones
 */
export default {
  processIEEEDocument,
  extractReferences,
  replaceReferencesWithNumbers,
  processReferences,
  generateReferencesHTML,
  extractMetadata,
  generateTitleSection,
  generateAbstract,
  processEquations,
  processFigures,
  processTables
};
