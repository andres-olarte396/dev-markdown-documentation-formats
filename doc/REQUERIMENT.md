# ✅ Especificación completa para implementar Normas APA 7 en tu pipeline Markdown → HTML → PDF

Esto reemplaza parcialmente tu “Norma Zappa” y la convierte en un **estilo APA 7 automatizado**.

---

# 1. Parámetros obligatorios APA 7 (para aplicar por CSS/JS)

### 📄 Márgenes APA

* 2.54 cm en **todos los lados**
* Configuración para impresión:

  ```
  top: 2.54cm
  bottom: 2.54cm
  left: 2.54cm
  right: 2.54cm
  ```

### 🔤 Tipografía APA

* Fuente: **Times New Roman 12 pt**
  (También permite Arial 11, Calibri 11, Georgia 11, pero TNR 12 es la típica)

### 📏 Espaciado APA

* Todo el documento → **Doble espacio**
* Entre párrafos → **Sin espacio adicional**
* Sangría en primera línea → **0.5 pulgadas (1.27 cm)**

### 🔖 Encabezado APA (estilo estudiante o profesional)

**Página 1:**

* Encabezado a la izquierda: Título corto EN MAYÚSCULAS
* Página 1 profesional → número de página alineado a la derecha

**Resto de páginas:**

* Igual, pero sin la etiqueta “Running head:”

### 🔢 Numeración de página

* Esquina superior derecha
* Desde la portada, sin excepciones

### 🏷️ Títulos (levels)

APA define 5 niveles de encabezado. Tu Markdown debe autoconvertir:

| Markdown | APA level | Estilo                               |
| -------- | --------- | ------------------------------------ |
| `#`      | Nivel 1   | Centrado, negrita                    |
| `##`     | Nivel 2   | Alineado izquierda, negrita          |
| `###`    | Nivel 3   | Alineado izquierda, negrita, cursiva |
| `####`   | Nivel 4   | Sangrado + negrita                   |
| `#####`  | Nivel 5   | Sangrado + negrita + cursiva         |

### 🔗 Citas APA

* Cita corta → `(Apellido, año, p. xx)`
* Cita larga (bloque, +40 palabras) → bloque sangrado 1.27 cm, sin comillas

### 📚 Referencias

* Orden alfabético
* Sangría francesa (hanging indent de 1.27 cm)
* Doble espacio

---

# 2. Archivo de configuración para APA

**`zappa.apa.config.js`** — Sobrescribe tus otros estilos.

```js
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
    enableApaLevels: true
  },

  print: {
    repeatHeader: true,
    repeatFooter: false,
    colorMode: "full",
    pageBreakRules: {
      avoidBreakInTables: true,
      avoidBreakInHeadings: true
    }
  }
};
```

---

# 3. CSS base para formato APA (listo para imprimir)

**`apa.css`**

```css
body {
  font-family: "Times New Roman", serif;
  font-size: 12pt;
  line-height: 2;
  background: #fff;
  color: #000;
  margin: 0;
  padding: 0;
}

p {
  text-indent: 1.27cm;
  margin: 0;
}

/* Quitar indentación en elementos especiales */
p:first-child,
h1, h2, h3, h4, h5,
.title-page p {
  text-indent: 0;
}

/* Encabezados APA */
h1 {
  text-align: center;
  font-weight: bold;
  margin-top: 2rem;
}

h2 {
  font-weight: bold;
  text-align: left;
}

h3 {
  font-weight: bold;
  text-align: left;
  font-style: italic;
}

h4 {
  margin-left: 1.27cm;
  font-weight: bold;
}

h5 {
  margin-left: 1.27cm;
  font-weight: bold;
  font-style: italic;
}

/* Referencias APA */
.references p {
  text-indent: -1.27cm;
  padding-left: 1.27cm;
}
```

---

# 4. Motor JS para transformar Markdown → APA según niveles

**`apa.processor.js`**

```js
export function applyApaHeadings(html) {
  return html
    .replace(/<h1>/g, '<h1 class="apa-level-1">')
    .replace(/<h2>/g, '<h2 class="apa-level-2">')
    .replace(/<h3>/g, '<h3 class="apa-level-3">')
    .replace(/<h4>/g, '<h4 class="apa-level-4">')
    .replace(/<h5>/g, '<h5 class="apa-level-5">');
}
```

---

# 5. Script para inyectar estilos de impresión APA

**`apa.print.js`**

```js
export function injectApaPrintStyles(config) {
  const style = document.createElement("style");
  style.type = "text/css";
  style.media = "print";

  style.innerHTML = `
    @page {
      margin: ${config.layout.margins.top}
              ${config.layout.margins.right}
              ${config.layout.margins.bottom}
              ${config.layout.margins.left};
    }

    header {
      position: running(header);
    }

    footer {
      position: running(footer);
    }
  `;

  document.head.appendChild(style);
}
```

---

# 6. Resultado final

Cuando abras tu documento Markdown en el navegador:

1. Se aplica **apa.css** como stylesheet.
2. Se cargan los parámetros desde `zappa.apa.config.js`.
3. El motor JS:

   * Ajusta niveles de encabezado.
   * Aplica indentación, espaciado y tipografía.
   * Configura márgenes y encabezados para impresión.
4. Al imprimir → Chrome / Edge generarán un PDF **cumpliendo normas APA**.

---

# Si quieres, puedo hacer uno de estos pasos ahora:

### ✔ Generarte **la plantilla HTML completa APA**

### ✔ Generar **la portada APA automática**

### ✔ Crear **un documento Markdown de ejemplo** ya formateado

### ✔ Unificar los archivos de configuración en una suite APA

### ✔ Armarte un **build pipeline** (Node) que produce PDF APA con un solo comando

¿Sobre cuál quieres avanzar?
