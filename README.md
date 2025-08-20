# Frontend Delivery — Cocina Económica

Sitio **estático** hecho con **HTML/CSS/JS** (sin backend) para recibir pedidos por **WhatsApp**. Pensado para GitHub Pages.

## 🚀 ¿Qué incluye?
- Menú con búsqueda, filtro por categoría y ordenamiento
- Carrito persistente (localStorage)
- Formulario de pedido que **abre WhatsApp** con el resumen
- Estilos modernos y responsive
- Plantillas: **acta constitutiva**, **presupuesto**, **tabla de riesgos**

## 🛠️ Personalización rápida
1. Abre `app.js` y cambia:
   ```js
   const STORE = {
     nombre: "Cocina Económica",
     whatsapp: "5215555555555", // cámbialo por tu número (52 + 10 dígitos)
     costoEnvio: 0,
     horario: "9:00–16:00",
     direccion: "Tu dirección aquí",
   };
   ```
2. Edita el menú en el arreglo `MENU` (nombre, precio, categoría, etc.).

## 🧪 Probar en tu PC
Solo abre `index.html` en tu navegador (doble clic).

## 🌐 Publicar en **GitHub Pages** (sin comandos)
1. Crea un repo en GitHub (por ejemplo `cocina-delivery`).
2. Sube los archivos (`index.html`, `styles.css`, `app.js`, etc.).
   - Con **GitHub Desktop**: *File → Add local repository* o *Add files → Upload files* en la web.
3. En tu repositorio: **Settings → Pages**.
4. En *Build and deployment* selecciona **Deploy from a branch**.
5. En *Branch* elige **main** y **/root**. Guarda.
6. Espera a que aparezca el link de tu sitio (tarda 1–2 min).

> Si prefieres la terminal (Windows: Git Bash / PowerShell):
```bash
git init
git add .
git commit -m "Inicial"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/cocina-delivery.git
git push -u origin main
# Activa Pages como se indica arriba
```

## 📄 Entregables para la rúbrica
- `acta_constitutiva.md` → imprime y firma.
- `presupuesto.csv` → imprime (puedes abrirlo en Excel/Sheets).
- `tabla_riesgos.csv` → imprime.

## ✅ Checklist para calificar
- [ ] Proyecto publicado en GitHub Pages (link funcionando)
- [ ] Menú visible y botones “+ / -” suman/restan al carrito
- [ ] Total se actualiza y “Enviar por WhatsApp” abre el resumen
- [ ] Archivos de **presupuesto**, **acta** y **riesgos** llenados con tus datos
- [ ] Nombre del negocio y número de WhatsApp configurados en `app.js`

---

**Fecha:** 2025-08-20
