/**
 * Configuración de formato Harvard
 * Usado en Ciencias, Negocios, Economía
 */

export default {
  name: 'Harvard',
  fullName: 'Harvard Referencing System',
  description: 'Estilo de citación para ciencias y negocios',
  discipline: 'Ciencias, Negocios, Economía, Ciencias Sociales',
  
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
    fontFamily: 'Arial, Helvetica, sans-serif',
    fontSize: '12pt',
    lineHeight: 1.5,
    textAlign: 'left',
    paragraphSpacing: '6pt',
    firstLineIndent: '0in',
    
    title: {
      fontSize: '16pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginBottom: '12pt'
    },
    
    authors: {
      fontSize: '12pt',
      fontWeight: 'normal',
      textAlign: 'left',
      marginBottom: '12pt'
    }
  },
  
  headings: {
    h1. {
      fontSize: '14pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '18pt',
      marginBottom: '6pt',
      numbered: true,
      numberStyle: 'decimal'
    },
    h2: {
      fontSize: '13pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '12pt',
      marginBottom: '6pt',
      numbered: true,
      numberStyle: 'decimal-subsection' // 1.1, 1.2
    },
    h3: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '12pt',
      marginBottom: '6pt',
      numbered: true
    }
  },
  
  references: {
    title: 'References',
    style: 'author-year', // (Autor Año)
    order: 'alphabetical',
    
    titleStyle: {
      fontSize: '14pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '18pt',
      marginBottom: '12pt'
    },
    
    entryStyle: {
      fontSize: '12pt',
      lineHeight: 1.5,
      textAlign: 'left',
      hangingIndent: '0.5in'
    },
    
    inTextCitation: {
      format: 'author-year',
      examples: ['(Smith 2023)', '(Smith and Jones 2023)', '(Smith et al. 2023)']
    },
    
    format: {
      book: '{Author} ({Year}) *{Title}*. {City}: {Publisher}.',
      article: '{Author} ({Year}) {Title}. *{Journal}*, {Volume}({Issue}), pp. {Pages}.'
    }
  }
};
