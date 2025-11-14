/**
 * Procesador de formato Vancouver
 * Transforma documentos Markdown a formato de referencia biomédica Vancouver
 */

/**
 * Extrae y numera referencias del documento
 * Busca patrones [Author2023] y crea un mapa de números
 */
function extractReferences(html) {
  const refMap = new Map();
  let refCounter = 1;
  
  // Regex para encontrar citas en formato [Author2023]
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
 * Reemplaza referencias en el texto con números entre paréntesis
 * [Author2023] → (1)
 */
function replaceReferencesWithNumbers(html, refMap) {
  let result = html;
  
  // Reemplazar cada referencia con su número
  for (const [key, number] of refMap.entries()) {
    const regex = new RegExp(`\\[${key}\\]`, 'g');
    // Formato Vancouver: números entre paréntesis (1)
    result = result.replace(regex, `<cite>${number}</cite>`);
  }
  
  // Procesar citas múltiples consecutivas: (1)(2)(3) → (1-3)
  result = result.replace(
    /<cite>(\d+)<\/cite><cite>(\d+)<\/cite>/g,
    (match, num1, num2) => {
      const n1 = parseInt(num1);
      const n2 = parseInt(num2);
      if (n2 === n1 + 1) {
        return `<cite>${num1},${num2}</cite>`;
      }
      return match;
    }
  );
  
  // Formatear citas: añadir paréntesis
  result = result.replace(/<cite>(\d+)<\/cite>/g, '($1)');
  
  return result;
}

/**
 * Procesa la sección de referencias y las ordena por número
 */
function processReferences(markdown, refMap) {
  const references = [];
  
  // Encontrar la sección de Referencias
  const refSectionRegex = /##?\s+References?\s*\n([\s\S]*?)(?=\n##|\n---|\Z)/i;
  const match = markdown.match(refSectionRegex);
  
  if (!match) {
    return references;
  }
  
  const refSection = match[1];
  
  // Extraer cada referencia individual
  // Formato esperado: [AuthorYear] Texto de la referencia
  const refLines = refSection.split('\n').filter(line => line.trim());
  
  for (const line of refLines) {
    const refMatch = line.match(/^\[([A-Z][a-z]+\d{4}[a-z]?)\]\s+(.+)$/);
    if (refMatch) {
      const key = refMatch[1];
      const text = refMatch[2];
      const number = refMap.get(key);
      
      if (number) {
        references.push({
          number,
          key,
          text: formatVancouverReference(text)
        });
      }
    }
  }
  
  // Ordenar por número
  references.sort((a, b) => a.number - b.number);
  
  return references;
}

/**
 * Formatea una referencia individual según estilo Vancouver
 */
function formatVancouverReference(text) {
  // Aplicar formato Vancouver:
  // - Autores: Apellido Iniciales sin puntos
  // - Título: sin comillas ni cursiva
  // - Revista: abreviada, sin cursiva
  // - Año;Volumen(Número):Páginas.
  
  // Esta es una versión simplificada
  // En producción, se necesitaría un parser más sofisticado
  
  let formatted = text;
  
  // Abreviar nombres de revistas comunes
  const journalAbbreviations = {
    'New England Journal of Medicine': 'N Engl J Med',
    'Journal of the American Medical Association': 'JAMA',
    'The Lancet': 'Lancet',
    'British Medical Journal': 'BMJ',
    'Nature Medicine': 'Nat Med',
    'Proceedings of the National Academy of Sciences': 'Proc Natl Acad Sci USA',
    'Cell': 'Cell',
    'Science': 'Science',
    'Nature': 'Nature',
    'Circulation': 'Circulation',
    'Annals of Internal Medicine': 'Ann Intern Med'
  };
  
  for (const [full, abbrev] of Object.entries(journalAbbreviations)) {
    formatted = formatted.replace(full, abbrev);
  }
  
  return formatted;
}

/**
 * Genera el HTML de la lista de referencias numeradas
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
 * Procesa tablas y añade numeración Vancouver
 */
function processTables(html) {
  let result = html;
  let tableCounter = 1;
  
  // Buscar tablas y añadir caption si no existe
  result = result.replace(/<table>/gi, (match) => {
    const caption = `<caption>Table ${tableCounter}. </caption>`;
    tableCounter++;
    return `<table>\n${caption}`;
  });
  
  // Envolver tablas en wrapper
  result = result.replace(/<table>[\s\S]*?<\/table>/gi, (match) => {
    return `<div class="table-wrapper">\n${match}\n</div>`;
  });
  
  return result;
}

/**
 * Procesa figuras y añade numeración Vancouver
 */
function processFigures(html) {
  let result = html;
  let figureCounter = 1;
  
  // Buscar imágenes y convertirlas en figuras
  result = result.replace(/<img\s+([^>]*?)alt="([^"]*)"([^>]*?)>/gi, (match, before, alt, after) => {
    const caption = alt || `Figure ${figureCounter}`;
    const figure = `<figure class="figure-wrapper">
  <img ${before}alt="${alt}"${after}>
  <figcaption class="figure-caption">Figure ${figureCounter}. ${caption}</figcaption>
</figure>`;
    figureCounter++;
    return figure;
  });
  
  return result;
}

/**
 * Procesa el abstract estructurado (común en Vancouver)
 */
function processStructuredAbstract(html) {
  // Buscar abstract y detectar si es estructurado
  const abstractRegex = /<div class="abstract">([\s\S]*?)<\/div>/;
  const match = html.match(abstractRegex);
  
  if (!match) {
    return html;
  }
  
  let abstractContent = match[1];
  
  // Detectar secciones estructuradas comunes
  const sections = ['Background', 'Objective', 'Methods', 'Results', 'Conclusions', 'Limitations'];
  
  for (const section of sections) {
    const sectionRegex = new RegExp(`<p><strong>${section}:?</strong>\\s*(.*?)</p>`, 'gi');
    abstractContent = abstractContent.replace(sectionRegex, (match, content) => {
      return `<div class="abstract-section">
  <span class="abstract-section-title">${section}</span>${content}
</div>`;
    });
  }
  
  return html.replace(match[0], `<div class="abstract abstract-structured">${abstractContent}</div>`);
}

/**
 * Procesa abreviaturas y crea lista
 */
function processAbbreviations(html) {
  const abbreviations = new Map();
  
  // Detectar patrón: término (abreviatura)
  const abbrevRegex = /([A-Z][a-z\s]+)\s+\(([A-Z]{2,})\)/g;
  
  let match;
  while ((match = abbrevRegex.exec(html)) !== null) {
    const term = match[1];
    const abbrev = match[2];
    if (!abbreviations.has(abbrev)) {
      abbreviations.set(abbrev, term);
    }
  }
  
  if (abbreviations.size === 0) {
    return html;
  }
  
  // Generar sección de abreviaturas
  let abbrevSection = '<div class="abbreviations">\n';
  abbrevSection += '  <h3 class="abbreviations-title">Abbreviations</h3>\n';
  abbrevSection += '  <div class="abbreviation-list">\n';
  
  for (const [abbrev, term] of abbreviations.entries()) {
    abbrevSection += `    <p><span class="abbreviation-term">${abbrev}</span>: ${term}</p>\n`;
  }
  
  abbrevSection += '  </div>\n';
  abbrevSection += '</div>\n';
  
  // Insertar antes de las referencias
  const refIndex = html.indexOf('<div class="references">');
  if (refIndex !== -1) {
    html = html.substring(0, refIndex) + abbrevSection + html.substring(refIndex);
  } else {
    html += abbrevSection;
  }
  
  return html;
}

/**
 * Procesa el documento completo con formato Vancouver
 */
export function processVancouverDocument(html, markdown) {
  console.log('🔬 Procesando documento con formato Vancouver...');
  
  // 1. Extraer y mapear referencias
  const refMap = extractReferences(html);
  console.log(`   Encontradas ${refMap.size} referencias únicas`);
  
  // 2. Reemplazar citas en el texto con números
  html = replaceReferencesWithNumbers(html, refMap);
  
  // 3. Procesar sección de referencias
  const references = processReferences(markdown, refMap);
  
  // 4. Eliminar sección de referencias antigua del HTML
  html = html.replace(/<h2[^>]*>References?<\/h2>[\s\S]*?(?=<h[12]|$)/i, '');
  
  // 5. Procesar tablas
  html = processTables(html);
  
  // 6. Procesar figuras
  html = processFigures(html);
  
  // 7. Procesar abstract estructurado
  html = processStructuredAbstract(html);
  
  // 8. Procesar abreviaturas
  html = processAbbreviations(html);
  
  // 9. Generar nueva sección de referencias al final
  const referencesHTML = generateReferencesHTML(references);
  html += referencesHTML;
  
  console.log('✅ Documento Vancouver procesado');
  
  return html;
}

export default {
  processVancouverDocument,
  extractReferences,
  processReferences,
  formatVancouverReference
};
