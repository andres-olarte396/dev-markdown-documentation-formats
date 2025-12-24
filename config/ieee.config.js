/**
 * Configuración para formato IEEE (Institute of Electrical and Electronics Engineers)
 * Usado en: Ingeniería, Tecnología, Computación, Telecomunicaciones
 * 
 * Especificaciones basadas en IEEE Transactions Style Guide
 */

export default {
  name: 'IEEE',
  fullName: 'Institute of Electrical and Electronics Engineers',
  version: '2024',
  domain: ['ingeniería', 'tecnología', 'computación', 'telecomunicaciones'],
  
  /**
   * Configuración de página
   */
  page: {
    // Tamaño carta US (8.5" × 11")
    width: '8.5in',
    height: '11in',
    
    // Márgenes IEEE para dos columnas
    margins: {
      top: '0.75in',      // 1.9 cm
      right: '0.625in',   // 1.59 cm
      bottom: '1in',      // 2.54 cm
      left: '0.625in'     // 1.59 cm
    },
    
    // IEEE usa formato de dos columnas
    columns: {
      count: 2,
      gap: '0.17in',      // Espacio entre columnas (4.32mm)
      rule: {
        enabled: false,   // Sin línea divisoria entre columnas
        width: '1px',
        color: '#000'
      }
    },
    
    orientation: 'portrait'
  },
  
  /**
   * Tipografía
   */
  typography: {
    // Fuente principal
    fontFamily: 'Times New Roman, Times, serif',
    
    // Tamaños de fuente
    baseFontSize: '10pt',    // IEEE usa 10pt
    
    // Interlineado
    lineHeight: {
      normal: 1.15,          // Sencillo (no doble como APA)
      heading: 1.2,
      abstract: 1.15,
      references: 1.15
    },
    
    // Alineación
    textAlign: 'justify',    // Justificado en ambas columnas
    
    // Primera línea NO tiene sangría en IEEE
    paragraphIndent: '0',
    
    // Espaciado entre párrafos
    paragraphSpacing: '6pt'
  },
  
  /**
   * Encabezados
   */
  headings: {
    h1. {
      fontSize: '24pt',
      fontWeight: 'normal',
      textAlign: 'center',
      textTransform: 'none',
      marginTop: '0',
      marginBottom: '12pt',
      lineHeight: 1.2,
      // Título del paper (centrado, una sola columna)
      spanColumns: true
    },
    
    h2: {
      fontSize: '10pt',
      fontWeight: 'bold',
      textAlign: 'left',
      textTransform: 'uppercase',
      marginTop: '12pt',
      marginBottom: '6pt',
      lineHeight: 1.2,
      // Secciones principales (I. INTRODUCTION, II. RELATED WORK)
      numbering: {
        enabled: true,
        style: 'upper-roman',  // I, II, III, IV
        suffix: '. '
      }
    },
    
    h3: {
      fontSize: '10pt',
      fontWeight: 'bold',
      fontStyle: 'italic',
      textAlign: 'left',
      textTransform: 'none',
      marginTop: '10pt',
      marginBottom: '4pt',
      lineHeight: 1.2,
      // Subsecciones (A. Subsection Title)
      numbering: {
        enabled: true,
        style: 'upper-alpha',  // A, B, C
        suffix: '. '
      }
    },
    
    h4: {
      fontSize: '10pt',
      fontWeight: 'normal',
      fontStyle: 'italic',
      textAlign: 'left',
      textTransform: 'none',
      marginTop: '8pt',
      marginBottom: '4pt',
      lineHeight: 1.2,
      // Sub-subsecciones (1) Item, 2) Item)
      numbering: {
        enabled: true,
        style: 'decimal',
        suffix: ') '
      }
    }
  },
  
  /**
   * Abstract (Resumen)
   */
  abstract: {
    title: 'Abstract',
    fontSize: '9pt',
    fontStyle: 'italic',
    textAlign: 'justify',
    marginTop: '12pt',
    marginBottom: '12pt',
    indent: '0.2in',
    // Abstract va en una sola columna al inicio
    spanColumns: true,
    
    keywords: {
      enabled: true,
      label: 'Index Terms',  // IEEE usa "Index Terms"
      separator: ', ',
      fontStyle: 'italic',
      prefix: '—'           // Em dash antes de keywords
    }
  },
  
  /**
   * Metadatos del autor
   */
  author: {
    fontSize: '11pt',
    fontWeight: 'normal',
    textAlign: 'center',
    marginTop: '8pt',
    marginBottom: '6pt',
    spanColumns: true,
    
    // Afiliación
    affiliation: {
      fontSize: '10pt',
      fontStyle: 'italic',
      textAlign: 'center',
      marginBottom: '4pt'
    },
    
    // Email
    email: {
      fontSize: '9pt',
      fontStyle: 'italic',
      textAlign: 'center',
      marginBottom: '12pt'
    }
  },
  
  /**
   * Referencias
   */
  references: {
    title: 'REFERENCES',
    titleStyle: {
      fontSize: '10pt',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      textAlign: 'left',
      marginTop: '12pt',
      marginBottom: '6pt'
    },
    
    // Referencias numeradas en orden de aparición
    numberingStyle: 'numeric',    // [1], [2], [3]
    
    format: {
      fontSize: '9pt',
      lineHeight: 1.15,
      textAlign: 'justify',
      hangingIndent: '0.2in',
      spacing: '4pt'
    },
    
    // Ejemplo: [1] A. Author, "Title," Journal, vol. X, no. Y, pp. Z-W, Month Year.
    citationStyle: {
      inText: {
        format: '[{number}]',
        separator: ', ',
        rangeOperator: '–'
      },
      
      bibliography: {
        // Formato para artículos de revista
        article: '{authors}, "{title}," {journal}, vol. {volume}, no. {number}, pp. {pages}, {month} {year}.',
        
        // Formato para conferencias
        conference: '{authors}, "{title}," in {booktitle}, {location}, {year}, pp. {pages}.',
        
        // Formato para libros
        book: '{authors}, {title}. {location}: {publisher}, {year}.',
        
        // Formato para capítulos
        chapter: '{authors}, "{chapter}," in {title}, {editors}, Eds. {location}: {publisher}, {year}, pp. {pages}.'
      }
    }
  },
  
  /**
   * Figuras y Tablas
   */
  figures: {
    captionPosition: 'below',
    captionFormat: 'Fig. {number}. {caption}',
    fontSize: '9pt',
    textAlign: 'center',
    marginTop: '6pt',
    marginBottom: '12pt',
    
    numbering: {
      enabled: true,
      style: 'arabic',      // Fig. 1, Fig. 2
      resetPerSection: false
    }
  },
  
  tables: {
    captionPosition: 'above',
    captionFormat: 'TABLE {number}',
    secondaryFormat: '{caption}',
    fontSize: '9pt',
    textAlign: 'center',
    marginTop: '12pt',
    marginBottom: '6pt',
    
    numbering: {
      enabled: true,
      style: 'upper-roman',  // TABLE I, TABLE II
      resetPerSection: false
    },
    
    style: {
      borders: {
        top: '1pt solid black',
        bottom: '1pt solid black',
        middle: '0.5pt solid black',
        sides: 'none'
      },
      cellPadding: '4pt',
      fontSize: '9pt',
      headerBackground: 'none'
    }
  },
  
  /**
   * Ecuaciones
   */
  equations: {
    numbering: {
      enabled: true,
      style: 'decimal',      // (1), (2), (3)
      position: 'right',
      format: '({number})'
    },
    textAlign: 'center',
    marginTop: '6pt',
    marginBottom: '6pt'
  },
  
  /**
   * Código fuente
   */
  code: {
    fontFamily: 'Courier New, monospace',
    fontSize: '9pt',
    lineHeight: 1.2,
    backgroundColor: '#f5f5f5',
    border: '1px solid #ddd',
    padding: '8pt',
    marginTop: '6pt',
    marginBottom: '6pt'
  },
  
  /**
   * Listas
   */
  lists: {
    ordered: {
      style: 'decimal',      // 1, 2, 3
      marginLeft: '0.25in',
      spacing: '2pt'
    },
    
    unordered: {
      style: 'disc',         // •
      marginLeft: '0.25in',
      spacing: '2pt'
    }
  },
  
  /**
   * Encabezado y pie de página
   */
  header: {
    enabled: true,
    
    // Primera página
    firstPage: {
      left: '',
      center: '',
      right: ''
    },
    
    // Páginas siguientes
    evenPages: {
      left: '{journalName}',
      center: '',
      right: ''
    },
    
    oddPages: {
      left: '',
      center: '',
      right: '{authorLastName}: {shortTitle}'
    },
    
    fontSize: '8pt',
    fontStyle: 'italic',
    marginTop: '0.5in'
  },
  
  footer: {
    enabled: true,
    
    format: {
      left: '',
      center: '{pageNumber}',
      right: ''
    },
    
    fontSize: '8pt',
    marginBottom: '0.5in'
  },
  
  /**
   * Colores y tema
   */
  colors: {
    text: '#000000',
    background: '#ffffff',
    link: '#0066cc',
    linkVisited: '#800080',
    heading: '#000000',
    border: '#000000'
  },
  
  /**
   * Características especiales IEEE
   */
  special: {
    // Copyright notice al pie de primera página
    copyright: {
      enabled: true,
      position: 'bottom-left',
      fontSize: '7pt',
      text: '© {year} IEEE. Personal use is permitted, but republication/redistribution requires IEEE permission.'
    },
    
    // Nota de manuscrito
    manuscript: {
      enabled: true,
      text: 'Manuscript received {date}; revised {date}.',
      position: 'footer-first-page',
      fontSize: '8pt'
    },
    
    // Biografías al final (opcional)
    biography: {
      enabled: true,
      photoWidth: '1in',
      photoHeight: '1.25in',
      fontSize: '9pt'
    }
  },
  
  /**
   * Exportación
   */
  export: {
    pdf: {
      embedFonts: true,
      colorMode: 'rgb',
      compression: true
    },
    
    word: {
      template: 'ieee-transaction',
      compatibility: 'word2016'
    }
  }
};
