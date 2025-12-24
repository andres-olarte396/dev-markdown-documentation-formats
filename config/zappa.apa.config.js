/**
 * Configuración APA 7 para Zappa
 * Sobrescribe estilos base con normas APA 7ma edición
 */

export default {
  layout: {
    page: {
      size: "Letter",
      orientation: "portrait"
    },
    margins: {
      top: "2.54cm",
      right: "2.54cm",
      bottom: "2.54cm",
      left: "2.54cm"
    },
    headerSpacing: "1.5cm",
    footerSpacing: "1cm",
    contentWidth: "100%"
  },

  style: {
    fonts: {
      headingFont: "'Times New Roman', serif",
      bodyFont: "'Times New Roman', serif",
      codeFont: "'Courier New', monospace"
    },
    fontSizes: {
      body: "12pt",
      h1. "12pt",
      h2: "12pt",
      h3: "12pt",
      h4: "12pt",
      h5: "12pt"
    },
    lineHeight: {
      body: 2,
      headings: 2
    },
    colors: {
      text: "#000000",
      background: "#ffffff"
    },
    spacing: {
      paragraph: "0",
      indent: "1.27cm"
    }
  },

  headings: {
    enableApaLevels: true,
    levels: {
      1. { align: "center", bold: true, italic: false },
      2: { align: "left", bold: true, italic: false },
      3: { align: "left", bold: true, italic: true },
      4: { align: "left", bold: true, italic: false, indent: "1.27cm" },
      5: { align: "left", bold: true, italic: true, indent: "1.27cm" }
    }
  },

  citations: {
    shortQuote: {
      format: "(Apellido, año, p. xx)"
    },
    longQuote: {
      minWords: 40,
      indent: "1.27cm",
      removeQuotes: true
    }
  },

  references: {
    order: "alphabetical",
    hangingIndent: "1.27cm",
    lineHeight: 2
  },

  print: {
    repeatHeader: true,
    repeatFooter: false,
    colorMode: "full",
    pageBreakRules: {
      avoidBreakInTables: true,
      avoidBreakInHeadings: true
    }
  },

  header: {
    runningHead: {
      enabled: true,
      maxLength: 50,
      uppercase: true,
      align: "left"
    },
    pageNumber: {
      enabled: true,
      align: "right",
      format: "arabic"
    }
  }
};
