/**
 * Configuración de formato MLA (Modern Language Association)
 * Usado en Literatura, Humanidades, Artes
 * Basado en: MLA Handbook, 9th Edition
 */

export default {
  name: 'MLA',
  fullName: 'Modern Language Association',
  description: 'Estilo de citación para literatura y humanidades',
  discipline: 'Literatura, Humanidades, Artes, Lenguas',
  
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
      fontSize: '12pt',
      fontWeight: 'normal',
      textAlign: 'center',
      marginTop: '0in',
      marginBottom: '12pt',
      textTransform: 'none',
      lineHeight: 2.0
    },
    
    authors: {
      fontSize: '12pt',
      fontWeight: 'normal',
      textAlign: 'center',
      marginBottom: '12pt',
      lineHeight: 2.0
    }
  },
  
  headings: {
    h1: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: '0pt',
      marginBottom: '12pt',
      numbered: false
    },
    h2: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'left',
      marginTop: '12pt',
      marginBottom: '0pt',
      numbered: false
    },
    h3: {
      fontSize: '12pt',
      fontWeight: 'normal',
      fontStyle: 'italic',
      textAlign: 'left',
      marginTop: '12pt',
      marginBottom: '0pt',
      numbered: false
    }
  },
  
  header: {
    enabled: true,
    position: 'right',
    format: '{lastName} {pageNumber}',
    fontSize: '12pt',
    marginRight: '0.5in'
  },
  
  references: {
    title: 'Works Cited',
    style: 'author-page', // (Autor página)
    order: 'alphabetical',
    
    titleStyle: {
      fontSize: '12pt',
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: '12pt',
      marginBottom: '12pt'
    },
    
    entryStyle: {
      fontSize: '12pt',
      lineHeight: 2.0,
      textAlign: 'left',
      hangingIndent: '0.5in',
      spacing: '0pt'
    },
    
    inTextCitation: {
      format: 'author-page', // (Autor página)
      examples: ['(Smith 45)', '(Smith and Jones 23)', '(Smith et al. 67)']
    },
    
    format: {
      book: '{Author}. *{Title}*. {Publisher}, {Year}.',
      article: '{Author}. "{Title}." *{Journal}*, vol. {Volume}, no. {Issue}, {Year}, pp. {Pages}.',
      website: '{Author}. "{Title}." *{Site}*, {Publisher}, {Date}, {URL}.'
    }
  },
  
  tables: {
    captionPosition: 'top',
    numbering: { style: 'arabic', prefix: 'Table ', separator: '. ' }
  },
  
  figures: {
    captionPosition: 'bottom',
    numbering: { style: 'arabic', prefix: 'Fig. ', separator: '. ' }
  }
};
