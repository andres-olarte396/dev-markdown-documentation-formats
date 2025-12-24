/**
 * Script de construcción para generar documentos Word con formato APA 7
 * Usa la librería docx para crear archivos .docx
 */

import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, convertInchesToTwip, Table, TableRow, TableCell, WidthType, BorderStyle } from 'docx';
import { marked } from 'marked';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';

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
 * Convierte Markdown a elementos de documento Word
 */
function markdownToDocx(markdown, metadata = {}) {
  const lines = markdown.split('\n');
  const paragraphs = [];
  
  let inCodeBlock = false;
  let inList = false;
  let listLevel = 0;
  let lastWasHeading = false;
  let inSpecialSection = false;
  let specialSectionType = null;
  let nextPageBreak = false; // Bandera para aplicar salto en el siguiente párrafo
  let inTable = false;
  let tableRows = [];
  
  // Detectar secciones especiales de tesis
  const specialSections = [
    'Dedicatoria',
    'Agradecimientos',
    'Tabla de Contenido',
    'Índice de Figuras',
    'Lista de Figuras',
    'Índice de Tablas',
    'Lista de Tablas',
    'Índice de Anexos',
    'Lista de Anexos'
  ];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Saltar líneas vacías
    if (!line.trim() && !inCodeBlock) {
      // No agregar párrafo vacío si viene después de ---
      if (!nextPageBreak) {
        paragraphs.push(new Paragraph({ text: '' }));
      }
      lastWasHeading = false;
      continue;
    }
    
    // Code blocks
    if (line.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      lastWasHeading = false;
      continue;
    }
    
    if (inCodeBlock) {
      paragraphs.push(new Paragraph({
        text: line,
        style: 'Code',
        spacing: { before: 100, after: 100 },
        pageBreakBefore: nextPageBreak
      }));
      nextPageBreak = false;
      lastWasHeading = false;
      continue;
    }
    
    // Saltos de página (---)
    if (line === '---') {
      // Si estamos en una tabla, finalizarla
      if (inTable && tableRows.length > 0) {
        paragraphs.push(createTableFromRows(tableRows, nextPageBreak));
        tableRows = [];
        inTable = false;
      }
      
      // Marcar que el siguiente párrafo debe tener salto de página
      nextPageBreak = true;
      lastWasHeading = false;
      inSpecialSection = false;
      specialSectionType = null;
      continue;
    }
    
    // Detectar tablas (| col1 | col2 |)
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      const cells = line.split('|').filter(cell => cell.trim()).map(cell => cell.trim());
      
      // Saltar líneas de separación (|---|---|)
      if (cells.every(cell => /^-+$/.test(cell.trim()))) {
        continue;
      }
      
      inTable = true;
      tableRows.push(cells);
      lastWasHeading = false;
      continue;
    } else if (inTable && tableRows.length > 0) {
      // Finalizar tabla si ya no hay más líneas de tabla
      paragraphs.push(createTableFromRows(tableRows, nextPageBreak));
      tableRows = [];
      inTable = false;
      nextPageBreak = false;
    }
    
    // Headings
    if (line.startsWith('#')) {
      const level = line.match(/^#+/)[0].length;
      const text = line.replace(/^#+\s*/, '').trim();
      
      // Detectar secciones especiales
      if (specialSections.includes(text)) {
        inSpecialSection = true;
        specialSectionType = text;
      } else if (level === 1 || level === 2) {
        inSpecialSection = false;
        specialSectionType = null;
      }
      
      const headingLevels = {
        1. HeadingLevel.HEADING_1,
        2: HeadingLevel.HEADING_2,
        3: HeadingLevel.HEADING_3,
        4: HeadingLevel.HEADING_4,
        5: HeadingLevel.HEADING_5
      };
      
      paragraphs.push(new Paragraph({
        text: text,
        heading: headingLevels[level] || HeadingLevel.HEADING_1,
        alignment: level === 1 ? AlignmentType.CENTER : AlignmentType.LEFT,
        spacing: { before: 400, after: 200 },
        pageBreakBefore: nextPageBreak
      }));
      
      nextPageBreak = false;
      lastWasHeading = true;
      continue;
    }
    
    // Listas
    if (line.match(/^(\s*)([-*+]|\d+\.)\s+/)) {
      const match = line.match(/^(\s*)([-*+]|\d+\.)\s+(.*)/);
      const indent = match[1].length;
      const text = match[3];
      
      paragraphs.push(new Paragraph({
        text: text,
        bullet: { level: Math.floor(indent / 2) },
        spacing: { before: 100, after: 100 },
        pageBreakBefore: nextPageBreak
      }));
      
      nextPageBreak = false;
      lastWasHeading = false;
      continue;
    }
    
    // Párrafos normales con formato inline
    const textRuns = parseInlineFormatting(line);
    
    // Determinar si debe tener sangría:
    // - NO si está después de un encabezado
    // - NO si está en una sección especial (dedicatoria, agradecimientos, etc.)
    // - SÍ en todos los demás casos (párrafos normales del contenido)
    const shouldIndent = !lastWasHeading && !inSpecialSection;
    
    paragraphs.push(new Paragraph({
      children: textRuns,
      indent: shouldIndent ? {
        firstLine: convertInchesToTwip(0.5) // Sangría de 0.5 pulgadas (1.27 cm)
      } : undefined,
      spacing: { line: 480 }, // Doble espacio (line-height: 2)
      alignment: inSpecialSection && (specialSectionType === 'Dedicatoria' || specialSectionType === 'Agradecimientos')
        ? AlignmentType.CENTER
        : AlignmentType.LEFT,
      pageBreakBefore: nextPageBreak
    }));
    
    nextPageBreak = false;
    lastWasHeading = false;
  }
  
  // Si terminamos con una tabla pendiente, agregarla
  if (inTable && tableRows.length > 0) {
    paragraphs.push(createTableFromRows(tableRows, nextPageBreak));
  }
  
  return paragraphs;
}

/**
 * Crea una tabla de Word desde filas de datos
 */
function createTableFromRows(rows, pageBreak = false) {
  const tableRows = rows.map((rowCells, rowIndex) => {
    const cells = rowCells.map(cellText => {
      return new TableCell({
        children: [new Paragraph({
          children: parseInlineFormatting(cellText),
          spacing: { line: 360 } // Espacio simple en tablas
        })],
        margins: {
          top: 100,
          bottom: 100,
          left: 100,
          right: 100
        }
      });
    });
    
    return new TableRow({
      children: cells,
      tableHeader: rowIndex === 0 // Primera fila como encabezado
    });
  });
  
  return new Table({
    rows: tableRows,
    width: {
      size: 100,
      type: WidthType.PERCENTAGE
    },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1 },
      bottom: { style: BorderStyle.SINGLE, size: 1 },
      left: { style: BorderStyle.SINGLE, size: 1 },
      right: { style: BorderStyle.SINGLE, size: 1 },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 1 },
      insideVertical: { style: BorderStyle.SINGLE, size: 1 }
    },
    pageBreakBefore: pageBreak
  });
}

/**
 * Parsea formato inline (negrita, cursiva, etc.)
 */
function parseInlineFormatting(text) {
  const runs = [];
  let currentText = '';
  let i = 0;
  
  while (i < text.length) {
    // Negrita y cursiva (***text***)
    if (text.substr(i, 3) === '***') {
      if (currentText) {
        runs.push(new TextRun(currentText));
        currentText = '';
      }
      const end = text.indexOf('***', i + 3);
      if (end !== -1) {
        runs.push(new TextRun({
          text: text.substring(i + 3, end),
          bold: true,
          italics: true
        }));
        i = end + 3;
        continue;
      }
    }
    
    // Negrita (**text**)
    if (text.substr(i, 2) === '**') {
      if (currentText) {
        runs.push(new TextRun(currentText));
        currentText = '';
      }
      const end = text.indexOf('**', i + 2);
      if (end !== -1) {
        runs.push(new TextRun({
          text: text.substring(i + 2, end),
          bold: true
        }));
        i = end + 2;
        continue;
      }
    }
    
    // Cursiva (*text*)
    if (text[i] === '*') {
      if (currentText) {
        runs.push(new TextRun(currentText));
        currentText = '';
      }
      const end = text.indexOf('*', i + 1);
      if (end !== -1) {
        runs.push(new TextRun({
          text: text.substring(i + 1, end),
          italics: true
        }));
        i = end + 1;
        continue;
      }
    }
    
    currentText += text[i];
    i++;
  }
  
  if (currentText) {
    runs.push(new TextRun(currentText));
  }
  
  return runs.length > 0 ? runs : [new TextRun(text)];
}

/**
 * Detecta si el contenido es una tesis (portada institucional)
 */
function detectThesisContent(content) {
  // Buscar patrones típicos de tesis/trabajos de grado
  const thesisPatterns = [
    /\*\*Autora?s?\*\*/i,
    /\*\*Asesora?s?\*\*/i,
    /Universidad/i,
    /Maestría/i,
    /Magíster/i,
    /Doctorado/i,
    /Facultad/i,
    /Escuela de/i
  ];
  
  return thesisPatterns.some(pattern => pattern.test(content));
}

/**
 * Procesa portada institucional de tesis
 */
function createThesisTitlePage(content) {
  const paragraphs = [];
  const lines = content.split('\n');
  
  for (const line of lines) {
    if (!line.trim()) {
      paragraphs.push(new Paragraph({ text: '' }));
      continue;
    }
    
    // Detectar título principal (primer H1)
    if (line.startsWith('#')) {
      const text = line.replace(/^#+\s*/, '').trim();
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text, bold: true, size: 26 })],
        alignment: AlignmentType.CENTER,
        spacing: { before: 400, after: 400 }
      }));
      continue;
    }
    
    // Procesar líneas con formato
    const textRuns = parseInlineFormatting(line);
    paragraphs.push(new Paragraph({
      children: textRuns,
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 100 }
    }));
  }
  
  // Agregar salto de página al final
  paragraphs.push(new Paragraph({
    text: '',
    pageBreakBefore: true
  }));
  
  return paragraphs;
}

/**
 * Crea la portada en Word (para artículos académicos con YAML)
 */
function createWordTitlePage(metadata) {
  if (!metadata.title) return [];
  
  return [
    new Paragraph({
      text: metadata.title || '',
      alignment: AlignmentType.CENTER,
      spacing: { before: 3000, after: 1000 },
      bold: true
    }),
    new Paragraph({
      text: metadata.author || '',
      alignment: AlignmentType.CENTER,
      spacing: { before: 500, after: 200 }
    }),
    new Paragraph({
      text: metadata.affiliation || '',
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 1000 }
    }),
    new Paragraph({
      text: metadata.course || '',
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 100 }
    }),
    new Paragraph({
      text: metadata.instructor || '',
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 100 }
    }),
    new Paragraph({
      text: metadata.date || new Date().toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 100 }
    }),
    new Paragraph({
      text: '',
      pageBreakBefore: true
    })
  ];
}

/**
 * Genera documento Word
 */
async function generateWord(markdownPath, outputPath = null, styleName = 'apa') {
  console.log(`📄 Procesando: ${markdownPath} (${styleName.toUpperCase()})`);
  
  const markdown = await fs.readFile(markdownPath, 'utf-8');
  const { metadata, content } = extractMetadata(markdown);
  
  // Determinar ruta de salida
  if (!outputPath) {
    const baseName = path.basename(markdownPath, path.extname(markdownPath));
    outputPath = path.join(path.dirname(markdownPath), `${baseName}.docx`);
  }
  
  console.log(`🚀 Generando documento Word con formato ${styleName.toUpperCase()}...`);
  
  // Detectar si es una tesis (portada institucional)
  const isThesis = detectThesisContent(content);
  
  let allParagraphs = [];
  
  if (isThesis) {
    // Para tesis: procesar toda la portada desde el Markdown
    // Extraer portada (hasta primer ---)
    const firstPageBreak = content.indexOf('\n---\n');
    if (firstPageBreak !== -1) {
      const titlePageContent = content.substring(0, firstPageBreak);
      const restContent = content.substring(firstPageBreak + 5); // +5 para saltar "\n---\n"
      
      const titlePageParagraphs = createThesisTitlePage(titlePageContent);
      const contentParagraphs = markdownToDocx(restContent, metadata);
      
      allParagraphs = [...titlePageParagraphs, ...contentParagraphs];
    } else {
      // Si no hay page break, procesar todo como contenido
      allParagraphs = markdownToDocx(content, metadata);
    }
  } else {
    // Para artículos académicos: usar portada YAML estándar
    const titlePageParagraphs = createWordTitlePage(metadata);
    const contentParagraphs = markdownToDocx(content, metadata);
    
    allParagraphs = [...titlePageParagraphs, ...contentParagraphs];
  }
  
  // Crear documento
  const doc = new Document({
    sections: [{
      properties: {
        page: {
          margin: {
            top: convertInchesToTwip(1),    // 2.54 cm = 1 pulgada
            right: convertInchesToTwip(1),
            bottom: convertInchesToTwip(1),
            left: convertInchesToTwip(1)
          }
        }
      },
      children: allParagraphs
    }],
    styles: {
      default: {
        document: {
          run: {
            font: 'Times New Roman',
            size: 24 // 12pt (tamaño en half-points)
          },
          paragraph: {
            spacing: {
              line: 480, // Doble espacio
              before: 0,
              after: 0
            }
          }
        }
      },
      paragraphStyles: [
        {
          id: 'Normal',
          name: 'Normal',
          run: {
            font: 'Times New Roman',
            size: 24
          },
          paragraph: {
            spacing: {
              line: 480 // Doble espacio (line-height: 2)
            }
          }
        },
        {
          id: 'Heading1',
          name: 'Heading 1',
          basedOn: 'Normal',
          next: 'Normal',
          run: {
            bold: true,
            size: 24,
            font: 'Times New Roman'
          },
          paragraph: {
            alignment: AlignmentType.CENTER,
            spacing: {
              before: 400,
              after: 200,
              line: 480
            }
          }
        },
        {
          id: 'Heading2',
          name: 'Heading 2',
          basedOn: 'Normal',
          next: 'Normal',
          run: {
            bold: true,
            size: 24,
            font: 'Times New Roman'
          },
          paragraph: {
            alignment: AlignmentType.LEFT,
            spacing: {
              before: 300,
              after: 150,
              line: 480
            }
          }
        },
        {
          id: 'Heading3',
          name: 'Heading 3',
          basedOn: 'Normal',
          next: 'Normal',
          run: {
            bold: true,
            italics: true,
            size: 24,
            font: 'Times New Roman'
          },
          paragraph: {
            alignment: AlignmentType.LEFT,
            spacing: {
              before: 200,
              after: 100,
              line: 480
            }
          }
        },
        {
          id: 'Heading4',
          name: 'Heading 4',
          basedOn: 'Normal',
          next: 'Normal',
          run: {
            bold: true,
            size: 24,
            font: 'Times New Roman'
          },
          paragraph: {
            alignment: AlignmentType.LEFT,
            indent: {
              left: convertInchesToTwip(0.5)
            },
            spacing: {
              before: 200,
              after: 100,
              line: 480
            }
          }
        },
        {
          id: 'Heading5',
          name: 'Heading 5',
          basedOn: 'Normal',
          next: 'Normal',
          run: {
            bold: true,
            italics: true,
            size: 24,
            font: 'Times New Roman'
          },
          paragraph: {
            alignment: AlignmentType.LEFT,
            indent: {
              left: convertInchesToTwip(0.5)
            },
            spacing: {
              before: 200,
              after: 100,
              line: 480
            }
          }
        },
        {
          id: 'Code',
          name: 'Code',
          basedOn: 'Normal',
          run: {
            font: 'Courier New',
            size: 20
          },
          paragraph: {
            spacing: {
              before: 100,
              after: 100,
              line: 360
            }
          }
        }
      ]
    }
  });
  
  // Generar archivo
  const buffer = await Packer.toBuffer(doc);
  await fs.writeFile(outputPath, buffer);
  
  console.log(`✅ Documento Word generado exitosamente: ${outputPath}`);
  
  // Calcular estadísticas
  const stats = await fs.stat(outputPath);
  console.log(`📊 Tamaño: ${(stats.size / 1024).toFixed(2)} KB`);
  
  return outputPath;
}

/**
 * Función principal
 */
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log(`
🎓 APA Markdown to Word Builder

Uso:
  npm run build:word <archivo.md> [salida.docx]
  npm run build:word ejemplos/ejemplo.md
  npm run build:word ejemplos/ejemplo.md output/documento.docx

Genera documentos Word (.docx) con formato APA 7 desde archivos Markdown.
    `);
    return;
  }
  
  const inputPath = path.resolve(args[0]);
  const outputPath = args[1] ? path.resolve(args[1]) : null;
  
  try {
    // Verificar que el archivo existe
    await fs.access(inputPath);
    
    // Generar documento Word
    await generateWord(inputPath, outputPath);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// Ejecutar si se llama directamente
if (process.argv[1] && process.argv[1].endsWith('build-word.js')) {
  main();
}

/**
 * Función para generar documento Word desde contenido markdown
 * Útil para APIs y servicios web
 */
export async function buildWordDocument(inputPath, outputPath, styleName = 'apa') {
  return await generateWord(inputPath, outputPath, styleName);
}

export { generateWord, extractMetadata };
