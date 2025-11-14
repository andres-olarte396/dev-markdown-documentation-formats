# 📄 Guía de Saltos de Página - APA Markdown to PDF

## ✨ Nueva Funcionalidad: Saltos de Página Automáticos

El sistema ahora soporta **saltos de página** usando el separador estándar de Markdown `---`.

---

## 🎯 Cómo Usar Saltos de Página

### Sintaxis Simple

En tu documento Markdown, simplemente escribe `---` en una línea separada donde quieras insertar un salto de página:

```markdown
# Sección 1

Contenido de la primera página.

---

# Sección 2

Esta sección comenzará en una página nueva.
```

### ⚠️ Importante

- El separador `---` debe estar en una **línea independiente**
- Deja una línea en blanco antes y después del `---`
- No uses `---` dentro del frontmatter YAML (que también usa `---`)

---

## 📋 Ejemplo Completo

```markdown
---
title: Mi Documento
author: Tu Nombre
---

# Introducción

Texto de introducción aquí.

---

# Capítulo 1

Este capítulo comienza en página nueva.

## Sección 1.1

Contenido de la sección.

---

# Capítulo 2

Otro capítulo en página nueva.

---

# Referencias

Referencias en página separada.
```

---

## 🎨 Comportamiento en Diferentes Medios

### En el Navegador (Visualización)
Los saltos de página son invisibles, pero el contenido se organizará correctamente.

### Al Imprimir o Generar PDF
- ✅ El separador `---` fuerza un salto de página
- ✅ El contenido siguiente comienza en página nueva
- ✅ Compatible con Chrome, Edge, Firefox
- ✅ Funciona tanto en impresión como en generación por CLI

---

## 💡 Casos de Uso Recomendados

### 1. **Separar Secciones Principales**
```markdown
# Metodología

Contenido...

---

# Resultados

Contenido en nueva página...
```

### 2. **Portada + Abstract Separados**
```markdown
(Portada generada automáticamente desde frontmatter)

---

# Resumen

Texto del resumen...

---

# Introducción

Comienza el documento...
```

### 3. **Referencias en Página Aparte**
```markdown
# Conclusiones

Texto final...

---

# Referencias

Lista de referencias...
```

### 4. **Anexos Separados**
```markdown
# Conclusiones

Final del documento.

---

# Anexo A

Material suplementario...

---

# Anexo B

Más material...
```

---

## 🔍 Verificación

Para verificar que los saltos funcionan:

1. **En el navegador:**
   - Presiona `Ctrl+P` (Vista preliminar de impresión)
   - Verás las páginas separadas correctamente

2. **Generando PDF:**
   ```powershell
   npm run build tu-documento.md
   ```
   - Abre el PDF generado
   - Verifica que las secciones estén en páginas separadas

---

## 📊 Ejemplo de Prueba Incluido

Prueba la funcionalidad con el ejemplo incluido:

```powershell
# Generar PDF de ejemplo con saltos
npm run build ejemplos/ejemplo-con-saltos.md

# Abrir en navegador
npm run dev
# Luego carga: ejemplo-con-saltos.md
```

---

## 🛠️ Implementación Técnica

### Conversión Automática

El sistema convierte automáticamente:

```
Markdown:  ---
    ↓
HTML:      <hr />
    ↓
APA:       <div class="page-break"></div>
    ↓
CSS:       page-break-after: always;
    ↓
PDF:       Nueva página
```

### Estilos CSS Aplicados

```css
.page-break {
  page-break-after: always;
  break-after: page;
  display: block;
  height: 0;
  margin: 0;
  padding: 0;
  border: none;
}
```

---

## ✅ Compatibilidad

- ✅ Chrome / Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Puppeteer (generación CLI)
- ✅ Windows, macOS, Linux

---

## 🎓 Buenas Prácticas APA

Según normas APA 7, considera usar saltos de página para:

1. **Separar portada del contenido**
2. **Abstract en página independiente**
3. **Referencias en página separada**
4. **Tablas grandes en páginas propias** (opcional)
5. **Apéndices/Anexos separados**

---

## 📝 Notas Adicionales

- Los saltos de página **NO** afectan la numeración
- La numeración continúa normalmente a través de las páginas
- Los running heads se mantienen en todas las páginas
- Compatible con todas las demás funcionalidades APA

---

**¡Ahora tienes control total sobre la paginación de tus documentos! 📄✨**
