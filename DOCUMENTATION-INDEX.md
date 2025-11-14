# 📚 Índice de Documentación

Guía completa de toda la documentación disponible en el proyecto.

## 📖 Documentación Principal

### Archivos de Inicio

| Archivo              | Descripción                                      | Para quién          |
| -------------------- | ------------------------------------------------ | ------------------- |
| `README.md`          | Documentación completa del proyecto              | Todos               |
| `QUICKSTART.md`      | Guía de inicio rápido (3 pasos)                  | Nuevos usuarios     |
| `IMPLEMENTATION.md`  | Resumen de implementación y estado del proyecto  | Desarrolladores     |

---

## 🎓 Guías de Estilos Académicos

### Configuraciones de Estilos

| Archivo                       | Estilo       | Disciplina                          |
| ----------------------------- | ------------ | ----------------------------------- |
| `config/zappa.apa.config.js`  | APA 7        | Psicología, Educación               |
| `config/ieee.config.js`       | IEEE         | Ingeniería, Tecnología              |
| `config/vancouver.config.js`  | Vancouver    | Medicina, Biomedicina               |
| `config/mla.config.js`        | MLA          | Literatura, Humanidades             |
| `config/chicago.config.js`    | Chicago      | Historia                            |
| `config/harvard.config.js`    | Harvard      | Ciencias, Negocios                  |
| `config/ama.config.js`        | AMA          | Medicina Clínica                    |

### Documentación de Estilos

- **`doc/ESTILOS-ACADEMICOS.md`** - Guía completa de los 7 estilos soportados
  - Comparación de formatos
  - Ejemplos de citas
  - Uso desde línea de comandos

---

## 📝 Documentación Técnica

### Especificaciones y Requerimientos

| Archivo                          | Contenido                                    |
| -------------------------------- | -------------------------------------------- |
| `doc/REQUERIMENT.md`             | Especificaciones técnicas completas APA 7    |
| `doc/COMANDOS.md`                | Referencia completa de comandos disponibles  |

### Funcionalidades Avanzadas

| Archivo                          | Tema                                         |
| -------------------------------- | -------------------------------------------- |
| `doc/ESTRATEGIA-TESIS.md`        | Manejo de documentos tipo tesis              |
| `doc/SALTOS-PAGINA.md`           | Sistema de saltos de página inteligentes     |
| `doc/OPTIMIZACION-PAGINAS.md`    | Optimización para evitar páginas en blanco   |

### Exportación de Documentos

| Archivo                          | Formato de Exportación                       |
| -------------------------------- | -------------------------------------------- |
| `doc/EXPORTACION-WEB.md`         | Visualización y exportación web              |
| `doc/EXPORTACION-WORD.md`        | Guía completa de exportación a Word          |
| `doc/PARIDAD-PDF-WORD.md`        | Comparación entre formatos PDF y Word        |
| `doc/RESUMEN-IMPLEMENTACION-WORD.md` | Resumen de implementación Word           |

### Mejoras y Correcciones

| Archivo                          | Descripción                                  |
| -------------------------------- | -------------------------------------------- |
| `doc/MEJORAS-WORD.md`            | Mejoras implementadas en exportación Word    |
| `doc/MEJORAS-TESIS.md`           | Mejoras específicas para tesis               |
| `doc/CORRECCIONES-TABLAS-SALTOS.md` | Correcciones de tablas y saltos          |

---

## 💻 Código Fuente

### Módulos Principales

| Archivo                    | Función                                        |
| -------------------------- | ---------------------------------------------- |
| `src/style-manager.js`     | Gestor central de estilos académicos           |
| `src/build.js`             | Generador de PDF (Puppeteer)                   |
| `src/build-word.js`        | Generador de documentos Word                   |
| `src/server.js`            | Servidor Express con API REST                  |

### Procesadores por Estilo

| Archivo                    | Estilo Académico                               |
| -------------------------- | ---------------------------------------------- |
| `src/apa.processor.js`     | Procesador APA 7                               |
| `src/ieee.processor.js`    | Procesador IEEE                                |
| `src/vancouver.processor.js` | Procesador Vancouver                         |
| `src/mla.processor.js`     | Procesador MLA                                 |
| `src/chicago.processor.js` | Procesador Chicago                             |
| `src/harvard.processor.js` | Procesador Harvard                             |
| `src/ama.processor.js`     | Procesador AMA                                 |
| `src/apa.print.js`         | Scripts de impresión, validación y estadísticas|

### Hojas de Estilo

| Archivo               | Estilo CSS para                                |
| --------------------- | ---------------------------------------------- |
| `styles/apa.css`      | Formato APA 7                                  |
| `styles/ieee.css`     | Formato IEEE (dos columnas)                    |
| `styles/vancouver.css`| Formato Vancouver                              |
| `styles/mla.css`      | Formato MLA                                    |
| `styles/chicago.css`  | Formato Chicago                                |
| `styles/harvard.css`  | Formato Harvard                                |
| `styles/ama.css`      | Formato AMA                                    |

---

## 📋 Ejemplos y Plantillas

### Documentos de Ejemplo

| Archivo                          | Tipo de Documento                            |
| -------------------------------- | -------------------------------------------- |
| `ejemplos/ejemplo.md`            | Artículo académico completo APA 7            |
| `ejemplos/ejemplo-ieee.md`       | Documento en formato IEEE                    |
| `ejemplos/ejemplo-vancouver.md`  | Documento en formato Vancouver               |
| `ejemplos/ejemplo-tablas.md`     | Demostración de tablas formateadas           |
| `ejemplos/ejemplo-con-saltos.md` | Uso de saltos de página                      |

### PDFs Generados (Referencia)

- `ejemplos/ejemplo.pdf` - Resultado de ejemplo APA
- `ejemplos/ejemplo-ieee.pdf` - Resultado de ejemplo IEEE
- `ejemplos/ejemplo-vancouver.pdf` - Resultado de ejemplo Vancouver
- `ejemplos/ejemplo-tablas.pdf` - Resultado de ejemplo con tablas

---

## 🌐 Interfaz Web

### Archivos Públicos

| Archivo                   | Descripción                                    |
| ------------------------- | ---------------------------------------------- |
| `public/index.html`       | Visualizador interactivo principal             |
| `public/apa.css`          | Estilos CSS públicos para APA                  |
| `public/apa.processor.js` | Procesador JavaScript público                  |
| `public/apa.print.js`     | Scripts de impresión y validación públicos     |

---

## 🔧 Configuración del Proyecto

### Archivos de Configuración

| Archivo          | Propósito                                      |
| ---------------- | ---------------------------------------------- |
| `package.json`   | Dependencias y scripts npm                     |
| `.gitignore`     | Archivos excluidos del control de versiones   |

---

## 🚀 Flujo de Trabajo Recomendado

### Para Nuevos Usuarios

1. **Inicio**: Leer `QUICKSTART.md`
2. **Detalles**: Revisar `README.md`
3. **Ejemplo**: Explorar `ejemplos/ejemplo.md`
4. **Práctica**: Crear tu propio documento

### Para Usuarios Avanzados

1. **Estilos**: Consultar `doc/ESTILOS-ACADEMICOS.md`
2. **Tesis**: Leer `doc/ESTRATEGIA-TESIS.md`
3. **Exportación**: Revisar `doc/EXPORTACION-WORD.md`
4. **Optimización**: Consultar `doc/OPTIMIZACION-PAGINAS.md`

### Para Desarrolladores

1. **Arquitectura**: Revisar `IMPLEMENTATION.md`
2. **Código**: Explorar `src/` y `styles/`
3. **Especificaciones**: Leer `doc/REQUERIMENT.md`
4. **API**: Consultar `src/server.js`

---

## 📞 Soporte y Ayuda

### Problemas Comunes

- **Errores de instalación**: Ver sección "Solución de Problemas" en `README.md`
- **Formato incorrecto**: Consultar `doc/REQUERIMENT.md`
- **Exportación Word**: Ver `doc/EXPORTACION-WORD.md`
- **Saltos de página**: Leer `doc/SALTOS-PAGINA.md`

### Recursos Externos

- Manuales de estilos académicos (enlaces en `README.md`)
- Documentación de herramientas (Puppeteer, marked.js, etc.)

---

## 📊 Mapa Rápido de Documentación

```
📚 DOCUMENTATION-INDEX.md (este archivo)
│
├── 📖 Documentación Principal
│   ├── README.md (Completa)
│   ├── QUICKSTART.md (Rápida)
│   └── IMPLEMENTATION.md (Técnica)
│
├── 🎓 Estilos Académicos
│   ├── config/ (7 archivos de configuración)
│   └── doc/ESTILOS-ACADEMICOS.md
│
├── 📝 Documentación Técnica (14 archivos en doc/)
│   ├── Especificaciones (REQUERIMENT.md, COMANDOS.md)
│   ├── Funcionalidades (ESTRATEGIA-TESIS.md, SALTOS-PAGINA.md)
│   ├── Exportación (EXPORTACION-WORD.md, PARIDAD-PDF-WORD.md)
│   └── Mejoras (MEJORAS-WORD.md, MEJORAS-TESIS.md)
│
├── 💻 Código Fuente
│   ├── src/ (12 archivos JavaScript)
│   └── styles/ (7 archivos CSS)
│
├── 📋 Ejemplos
│   └── ejemplos/ (5 documentos .md + PDFs generados)
│
└── 🌐 Interfaz Web
    └── public/ (HTML + JS + CSS)
```

---

**Última actualización**: 14 de noviembre de 2025

**Proyecto**: Sistema de Documentación Académica Multi-formato

**Estado**: ✅ Completo y Funcional
