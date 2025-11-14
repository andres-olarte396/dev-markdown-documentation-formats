/**
 * Configuración de formato AMA (American Medical Association)
 * Usado en Medicina Clínica, Investigación Médica
 * Basado en: AMA Manual of Style, 11th Edition
 */

export default {
  name: 'AMA',
  fullName: 'American Medical Association',
  description: 'Estilo de citación para medicina clínica',
  discipline: 'Medicina, Investigación Clínica, Ciencias de la Salud',
  
  page: {
    size: 'Letter',
    width: '8.5in',
    height: '11in',
    margins: {
      top: '1in',
      right: '1in',
      bottom: '1in',
      left: '1in'
    }
  },
  
  columns: { count: 1, gap: '0in', rule: false },
  
  typography: {
    fontFamily: 'Times New Roman, Times, serif',
    fontSize: '12pt',
    lineHeight: 2.0, // Doble espacio
    textAlign: 'left',
    paragraphSpacing: '0pt',
    firstLineIndent: '0.5in',
    
    title: {
      fontSize: '14pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginBottom: '12pt'
    },
    
    authors: {
      fontSize: '12pt',
      fontWeight: 'normal',
      textAlign: 'left',
      marginBottom: '6pt'
    }
  },
  
  headings: {
    h1: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'left',
      textTransform: 'uppercase',
      marginTop: '18pt',
      marginBottom: '6pt',
      numbered: false
    },
    h2: {
      fontSize: '12pt',
      fontWeight: 'bold',
      fontStyle: 'italic',
      textAlign: 'left',
      marginTop: '12pt',
      marginBottom: '6pt',
      numbered: false
    }
  },
  
  abstract: {
    title: 'Abstract',
    maxWords: 300,
    structured: true,
    sections: ['Objective', 'Design', 'Setting', 'Participants', 'Results', 'Conclusions']
  },
  
  references: {
    title: 'References',
    style: 'numeric-superscript', // Superíndice numérico
    order: 'citation',
    
    titleStyle: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '18pt',
      marginBottom: '12pt'
    },
    
    entryStyle: {
      fontSize: '11pt',
      lineHeight: 1.5,
      textAlign: 'left',
      hangingIndent: '0in',
      numberStyle: 'decimal'
    },
    
    inTextCitation: {
      format: 'superscript-numeric', // ¹, ², ¹²³
      examples: ['¹', '²', '¹⁻³', '¹'²'⁵']
    },
    
    format: {
      journalArticle: '{Authors}. {Title}. *{Journal}*. {Year};{Volume}({Issue}):{Pages}.',
      maxAuthors: 6,
      etAlAfter: 3
    }
  },
  
  tables: {
    captionPosition: 'top',
    numbering: { style: 'arabic', prefix: 'Table ', separator: '. ' },
    noteStyle: { fontSize: '10pt', fontStyle: 'normal' }
  },
  
  figures: {
    captionPosition: 'bottom',
    numbering: { style: 'arabic', prefix: 'Figure ', separator: '. ' },
    noteStyle: { fontSize: '10pt', fontStyle: 'normal' }
  }
};
