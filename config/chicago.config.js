/**
 * Configuración de formato Chicago (Chicago Manual of Style)
 * Usado en Historia, Humanidades, Ciencias Sociales
 * Basado en: The Chicago Manual of Style, 17th Edition
 */

export default {
  name: 'Chicago',
  fullName: 'Chicago Manual of Style',
  description: 'Estilo de citación para historia y humanidades',
  discipline: 'Historia, Humanidades, Ciencias Sociales',
  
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
    lineHeight: 2.0,
    textAlign: 'left',
    paragraphSpacing: '0pt',
    firstLineIndent: '0.5in',
    
    title: {
      fontSize: '14pt',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '18pt'
    },
    
    authors: {
      fontSize: '12pt',
      fontWeight: 'normal',
      textAlign: 'center',
      marginBottom: '12pt'
    }
  },
  
  headings: {
    h1: {
      fontSize: '14pt',
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: '24pt',
      marginBottom: '12pt',
      numbered: true,
      numberStyle: 'decimal' // 1, 2, 3
    },
    h2: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '18pt',
      marginBottom: '6pt',
      numbered: true,
      numberStyle: 'decimal'
    }
  },
  
  footnotes: {
    enabled: true,
    numbering: 'arabic',
    position: 'bottom',
    fontSize: '10pt',
    lineHeight: 1.5,
    separator: true
  },
  
  references: {
    title: 'Bibliography',
    style: 'notes-bibliography',
    order: 'alphabetical',
    
    titleStyle: {
      fontSize: '14pt',
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: '24pt',
      marginBottom: '12pt'
    },
    
    entryStyle: {
      fontSize: '12pt',
      lineHeight: 2.0,
      textAlign: 'left',
      hangingIndent: '0.5in'
    },
    
    inTextCitation: {
      format: 'superscript-notes', // Notas al pie con superíndice
      examples: ['¹', '²', '¹²']
    }
  }
};
