# 🚀 Inicio Rápido - APA Markdown to PDF

## Instalación

```powershell
npm install
```

## Uso Inmediato

### 1️⃣ Ver ejemplo en navegador
```powershell
npm run dev
```
Abre: http://localhost:8080

### 2️⃣ Generar PDF del ejemplo
```powershell
npm run build:example
```
Salida: `ejemplos/ejemplo.pdf`

### 3️⃣ Generar PDF de tu documento
```powershell
npm run build tu-archivo.md
```

## 📝 Crear tu Documento

1. Crea `mi-documento.md` en la carpeta `ejemplos/`
2. Agrega frontmatter con tus datos:
   ```yaml
   ---
   title: Mi Título
   author: Tu Nombre
   ---
   ```
3. Escribe tu contenido en Markdown
4. Genera el PDF:
   ```powershell
   npm run build ejemplos/mi-documento.md
   ```

## 📚 Más Información

- **Documentación completa**: Ver `README.md`
- **Especificaciones APA**: Ver `doc/REQUERIMENT.md`
- **Ejemplo completo**: Ver `ejemplos/ejemplo.md`

## ✅ Verificar Instalación

```powershell
node --version  # Debe ser v18 o superior
npm --version   # Debe ser v9 o superior
```

## 🆘 Problemas Comunes

**Error al instalar**: Ejecuta `npm cache clean --force` y vuelve a instalar

**No se genera PDF**: Verifica que tienes Node.js v18+

**Puerto 8080 ocupado**: Usa `npx http-server public -p 3000`

---

**¡Listo para comenzar! 🎓**
