/**
 * Configuración de formato Vancouver
 * Sistema de referencias biomédicas usado en medicina y ciencias de la salud
 * Basado en: Uniform Requirements for Manuscripts Submitted to Biomedical Journals
 */

export default {
  // Información del estilo
  name: 'Vancouver',
  fullName: 'Vancouver Referencing System',
  description: 'Sistema de referencias biomédicas para publicaciones médicas',
  discipline: 'Medicina, Biomedicina, Ciencias de la Salud',
  
  // Configuración de página
  page: {
    size: 'Letter', // 8.5" x 11"
    width: '8.5in',
    height: '11in',
    margins: {
      top: '1in',      // 2.54 cm
      right: '1in',    // 2.54 cm
      bottom: '1in',   // 2.54 cm
      left: '1in'      // 2.54 cm
    }
  },
  
  // Configuración de columnas (Vancouver usa una columna)
  columns: {
    count: 1,
    gap: '0in',
    rule: false
  },
  
  // Configuración de tipografía
  typography: {
    // Fuente principal
    fontFamily: 'Times New Roman, Times, serif',
    fontSize: '12pt',
    lineHeight: 2.0, // Doble espacio
    
    // Alineación
    textAlign: 'left', // Justificado a la izquierda (no justificado completo)
    
    // Párrafos
    paragraphSpacing: '0pt',
    firstLineIndent: '0.5in', // 1.27 cm
    
    // Título del documento
    title: {
      fontSize: '14pt',
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: '0in',
      marginBottom: '12pt',
      textTransform: 'none',
      lineHeight: 1.5
    },
    
    // Información de autores
    authors: {
      fontSize: '12pt',
      fontWeight: 'normal',
      textAlign: 'center',
      marginBottom: '6pt',
      lineHeight: 1.5
    },
    
    // Afiliación
    affiliation: {
      fontSize: '10pt',
      fontWeight: 'normal',
      textAlign: 'center',
      fontStyle: 'italic',
      marginBottom: '12pt',
      lineHeight: 1.5
    }
  },
  
  // Configuración de encabezados
  headings: {
    // Vancouver usa encabezados simples sin numeración automática
    h1: {
      fontSize: '14pt',
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: '24pt',
      marginBottom: '12pt',
      textTransform: 'uppercase',
      numbered: false
    },
    h2: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '18pt',
      marginBottom: '6pt',
      textTransform: 'none',
      numbered: false
    },
    h3: {
      fontSize: '12pt',
      fontWeight: 'bold',
      fontStyle: 'italic',
      textAlign: 'left',
      marginTop: '12pt',
      marginBottom: '6pt',
      textTransform: 'none',
      numbered: false
    },
    h4: {
      fontSize: '12pt',
      fontWeight: 'normal',
      fontStyle: 'italic',
      textAlign: 'left',
      marginTop: '12pt',
      marginBottom: '6pt',
      textTransform: 'none',
      numbered: false
    }
  },
  
  // Configuración del abstract
  abstract: {
    title: 'Abstract',
    titleStyle: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: '12pt',
      marginBottom: '6pt'
    },
    bodyStyle: {
      fontSize: '11pt',
      lineHeight: 1.5,
      textAlign: 'justify',
      marginLeft: '0.5in',
      marginRight: '0.5in'
    },
    maxWords: 250,
    structured: true, // Vancouver permite abstracts estructurados
    sections: ['Background', 'Methods', 'Results', 'Conclusions'],
    keywordsLabel: 'Keywords',
    keywordsSeparator: '; ',
    keywordsMax: 6
  },
  
  // Configuración de referencias
  references: {
    title: 'References',
    style: 'numeric', // Referencias numeradas
    order: 'citation', // Por orden de aparición en el texto
    
    titleStyle: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '18pt',
      marginBottom: '12pt'
    },
    
    entryStyle: {
      fontSize: '12pt',
      lineHeight: 2.0,
      textAlign: 'left',
      hangingIndent: '0in', // Vancouver no usa hanging indent
      numberStyle: 'decimal', // 1., 2., 3.
      spacing: '0pt'
    },
    
    // Formato de citas en el texto
    inTextCitation: {
      format: 'numeric', // (1), (2), (3)
      style: 'parentheses', // O 'superscript' según preferencia
      separator: ',',
      rangeConnector: '-',
      examples: ['(1)', '(2,3)', '(1-5)', '(1,3,5-7)']
    },
    
    // Abreviaturas de revistas según Index Medicus/PubMed
    journalAbbreviation: true,
    
    // Formato específico Vancouver
    format: {
      // Artículo de revista
      journalArticle: '{authors}. {title}. {journal}. {year};{volume}({issue}):{pages}.',
      
      // Libro
      book: '{authors}. {title}. {edition}. {city}: {publisher}; {year}.',
      
      // Capítulo de libro
      bookChapter: '{authors}. {chapter}. In: {editors}, editors. {book}. {city}: {publisher}; {year}. p. {pages}.',
      
      // Recurso web
      website: '{authors}. {title} [Internet]. {city}: {publisher}; {year} [cited {accessed}]. Available from: {url}',
      
      // Autor corporativo
      allowCorporateAuthor: true,
      
      // Máximo de autores antes de usar "et al."
      maxAuthors: 6,
      etAlAfter: 6
    }
  },
  
  // Configuración de tablas
  tables: {
    captionPosition: 'top',
    captionStyle: {
      fontSize: '11pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginBottom: '6pt'
    },
    numbering: {
      style: 'arabic', // Table 1, Table 2
      prefix: 'Table ',
      separator: '. '
    },
    bodyStyle: {
      fontSize: '10pt',
      lineHeight: 1.2,
      borders: 'horizontal' // Solo bordes superior e inferior
    },
    noteStyle: {
      fontSize: '9pt',
      fontStyle: 'italic',
      marginTop: '6pt'
    }
  },
  
  // Configuración de figuras
  figures: {
    captionPosition: 'bottom',
    captionStyle: {
      fontSize: '11pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '6pt'
    },
    numbering: {
      style: 'arabic', // Figure 1, Figure 2
      prefix: 'Figure ',
      separator: '. '
    },
    noteStyle: {
      fontSize: '9pt',
      fontStyle: 'italic',
      marginTop: '3pt'
    }
  },
  
  // Configuración de listas
  lists: {
    bullet: {
      marker: '•',
      indent: '0.5in',
      spacing: '6pt'
    },
    numbered: {
      format: 'decimal', // 1., 2., 3.
      indent: '0.5in',
      spacing: '6pt'
    }
  },
  
  // Configuración de notas al pie
  footnotes: {
    enabled: true,
    numbering: 'arabic', // 1, 2, 3
    position: 'bottom', // Al final de la página
    fontSize: '10pt',
    lineHeight: 1.5,
    separator: true
  },
  
  // Configuración de abreviaturas
  abbreviations: {
    enabled: true,
    title: 'Abbreviations',
    firstUseFormat: '{term} ({abbreviation})',
    subsequentUseFormat: '{abbreviation}'
  },
  
  // Configuración de conflictos de interés (común en medicina)
  conflictOfInterest: {
    enabled: true,
    title: 'Conflict of Interest',
    position: 'before-references'
  },
  
  // Configuración de agradecimientos
  acknowledgments: {
    enabled: true,
    title: 'Acknowledgments',
    position: 'before-references',
    fontSize: '11pt'
  },
  
  // Secciones típicas de un artículo médico Vancouver
  sections: {
    order: [
      'title',
      'authors',
      'affiliation',
      'abstract',
      'keywords',
      'introduction',
      'methods',
      'results',
      'discussion',
      'conclusion',
      'acknowledgments',
      'conflict-of-interest',
      'references'
    ],
    required: ['title', 'authors', 'abstract', 'methods', 'results', 'references']
  },
  
  // Configuración de exportación
  export: {
    pdf: {
      embedFonts: true,
      colorProfile: 'RGB',
      compression: true,
      metadata: {
        includeKeywords: true,
        includeAuthors: true
      }
    },
    word: {
      template: 'vancouver-template.docx',
      styleSet: 'vancouver',
      trackChanges: false,
      compatibility: 'Word2016'
    }
  },
  
  // Unidades y nomenclatura médica
  medical: {
    // Sistema Internacional de Unidades (SI)
    units: 'SI',
    
    // Nomenclatura
    geneticTerms: 'HGVS', // Human Genome Variation Society
    chemicalNames: 'IUPAC',
    drugNames: 'genericFirst', // Nombre genérico primero, marca entre paréntesis
    
    // Formato de valores numéricos
    numbers: {
      decimalSeparator: '.',
      thousandsSeparator: ',',
      rangeConnector: '-',
      uncertaintyFormat: '±'
    }
  }
};
