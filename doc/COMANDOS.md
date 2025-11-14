# 🚀 Guía Rápida de Comandos

## 📝 Generación de Documentos

### PDF

```powershell
# Generar PDF desde Markdown
npm run build ejemplos/ejemplo.md

# Artículo académico
npm run build ejemplos/ejemplo.md

# Tesis con portada institucional
npm run build ejemplos/ejemplo2.md

# Especificar archivo de salida
node src/build.js input.md output/documento.pdf
```

### Word

```powershell
# Generar Word desde Markdown
npm run build:word ejemplos/ejemplo.md

# Artículo académico
npm run build:word ejemplos/ejemplo.md

# Tesis con portada institucional
npm run build:word ejemplos/ejemplo2.md

# Especificar archivo de salida
node src/build-word.js input.md output/documento.docx
```

### Generar Ambos Formatos

```powershell
# PDF
npm run build ejemplos/ejemplo.md

# Word
npm run build:word ejemplos/ejemplo.md
```

---

## 🎨 Visualización

```powershell
# Iniciar servidor web
npm run dev

# O directamente
npm run serve
```

Abre http://localhost:8080 en tu navegador.

---

## 📊 Estadísticas y Validación

```powershell
# Validar cumplimiento APA
npm run validate

# Estadísticas del documento
npm run stats
```

---

## 🔧 Desarrollo

```powershell
# Linter de Markdown
npm run lint:md

# Formatear Markdown
npm run format:md
```

---

## 📋 Ejemplos Disponibles

| Archivo | Tipo | Descripción |
|---------|------|-------------|
| `ejemplos/ejemplo.md` | Artículo | Con metadatos YAML, portada estándar APA |
| `ejemplos/ejemplo2.md` | Tesis | Portada institucional manual |

---

## 🎯 Flujo de Trabajo Típico

### 1. Crear documento Markdown

```markdown
---
title: Mi Artículo
author: Juan Pérez
affiliation: Universidad XYZ
date: 13 de noviembre de 2025
---

# Introducción

Primer párrafo del contenido...
```

### 2. Visualizar en navegador

```powershell
npm run dev
```

### 3. Generar PDF

```powershell
npm run build mi-documento.md
```

### 4. Generar Word (para edición)

```powershell
npm run build:word mi-documento.md
```

---

## 📐 Formato Markdown

### Encabezados

```markdown
# Nivel 1 (Centrado, Negrita)
## Nivel 2 (Izquierda, Negrita)
### Nivel 3 (Izquierda, Negrita, Cursiva)
#### Nivel 4 (Sangrado, Negrita)
##### Nivel 5 (Sangrado, Negrita, Cursiva)
```

### Saltos de Página

```markdown
Contenido de la página 1

---

Contenido de la página 2
```

### Formato Inline

```markdown
**Texto en negrita**
*Texto en cursiva*
***Negrita y cursiva***
```

### Secciones Especiales (Tesis)

```markdown
## Dedicatoria

Texto centrado, sin sangría...

---

## Agradecimientos

Texto centrado, sin sangría...

---

## Tabla de Contenido

Ítems sin sangría...

---
```

---

## 📦 Instalación Inicial

```powershell
# Clonar o descargar el proyecto
cd dev-marcdown-documentation-pdf

# Instalar dependencias
npm install

# Verificar instalación
npm run build:example
npm run build:word:example
```

---

## 🎓 Comandos por Tipo de Usuario

### Estudiante

```powershell
# Ver en navegador mientras escribes
npm run dev

# Generar PDF final
npm run build mi-tesis.md

# Generar Word para revisores
npm run build:word mi-tesis.md
```

### Profesor/Revisor

```powershell
# Abrir en Word para editar
npm run build:word documento-estudiante.md

# Generar PDF después de correcciones
npm run build documento-estudiante.md
```

### Investigador

```powershell
# Validar formato APA
npm run validate mi-articulo.md

# Ver estadísticas
npm run stats mi-articulo.md

# Generar ambos formatos
npm run build mi-articulo.md
npm run build:word mi-articulo.md
```

---

## 🔍 Resolución de Problemas

### Error: "Cannot find module"

```powershell
# Reinstalar dependencias
npm install
```

### PDF/Word no se genera

```powershell
# Verificar sintaxis del Markdown
npm run lint:md

# Ejecutar directamente
node src/build.js ejemplos/ejemplo.md
node src/build-word.js ejemplos/ejemplo.md
```

### Servidor no inicia

```powershell
# Usar puerto diferente
npx http-server public -p 3000 -o
```

---

## 📚 Documentación Completa

| Documento | Descripción |
|-----------|-------------|
| `README.md` | Documentación principal |
| `doc/REQUERIMENT.md` | Especificaciones del sistema |
| `doc/EXPORTACION-WORD.md` | Guía de exportación Word |
| `doc/MEJORAS-WORD.md` | Mejoras implementadas |
| `doc/PARIDAD-PDF-WORD.md` | Comparación PDF vs Word |
| `doc/ESTRATEGIA-TESIS.md` | Manejo de documentos tipo tesis |
| `doc/SALTOS-PAGINA.md` | Sistema de saltos de página |
| `doc/OPTIMIZACION-PAGINAS.md` | Optimización de páginas |

---

## 🎯 Atajos Útiles

```powershell
# Generar PDF del ejemplo
npm run build:example

# Generar Word del ejemplo
npm run build:word:example

# Ver en navegador
npm run dev

# Todo en uno (ejemplo completo)
npm run build:example; npm run build:word:example; npm run dev
```

---

## 💡 Tips

1. **Usa `---` para saltos de página** - Funciona en PDF y Word
2. **Secciones especiales** - Se detectan automáticamente (Dedicatoria, Agradecimientos, etc.)
3. **Primer párrafo** - Después de encabezado NO tiene sangría (regla APA)
4. **Metadatos YAML** - Para artículos académicos con portada estándar
5. **Portada manual** - Para tesis con formato institucional

---

*Última actualización: 13 de noviembre de 2025*
