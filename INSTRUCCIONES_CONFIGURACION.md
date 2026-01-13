# 🔧 Instrucciones de Configuración

## Tu Hoja de Cálculo
**ID**: `1UrGpL-S3eV1wzhrGKnG6EP-xwsU3wHnvh2MYewoSR4U`  
**URL**: https://docs.google.com/spreadsheets/d/1UrGpL-S3eV1wzhrGKnG6EP-xwsU3wHnvh2MYewoSR4U/edit

---

## ✅ Paso 1: Crear las Hojas en Google Sheets

Ve a tu hoja de cálculo y crea estas hojas (pestañas en la parte inferior):

### 1. Hoja "Lavadoras"
Haz clic en el "+" para crear una nueva hoja, renómbrala como **"Lavadoras"** (sin comillas, exactamente así).

En la **primera fila** (A1, B1, C1, D1, E1), escribe:
```
ID    | Nombre | Estado | Última Mantención | Fecha Creación
```

### 2. Hoja "Tarifas"
Crea otra hoja, nómbrala **"Tarifas"**.

Primera fila:
```
ID | Tipo | Precio | Duración | Activa | Fecha Creación
```

### 3. Hoja "Usuarios"
Crea hoja **"Usuarios"**.

Primera fila:
```
Usuario | Rol | Email | Activo | Fecha Creación
```

### 4. Hoja "Solicitudes"
Crea hoja **"Solicitudes"**.

Primera fila:
```
ID | Cliente Nombre | Cliente Teléfono | Lavadora | Tarifa | Fecha/Hora Entrega | Dirección | Estado | Creado Por | Notas | Fecha Creación
```

### 5. Hoja "Pagos"
Crea hoja **"Pagos"**.

Primera fila:
```
ID | Solicitud ID | Monto | Tipo | Estado | Notas | Reportado Por | Fecha
```

⚠️ **IMPORTANTE**: Los nombres de las hojas deben ser EXACTAMENTE como están aquí (con mayúsculas/minúsculas).

---

## ✅ Paso 2: Actualizar Google Apps Script

1. Ve a tu proyecto en Google Apps Script
2. Verifica que en la línea 22 (aproximadamente) esté:
   ```javascript
   const SPREADSHEET_ID = '1UrGpL-S3eV1wzhrGKnG6EP-xwsU3wHnvh2MYewoSR4U';
   ```
   (Ya está actualizado en el archivo `google-apps-script-example.gs`)
3. **Guarda** el proyecto (icono de disco 💾 o Ctrl+S / Cmd+S)

---

## ✅ Paso 3: Desplegar como Aplicación Web

1. En Google Apps Script, haz clic en el botón **"Desplegar"** (esquina superior derecha, botón azul)
2. Selecciona **"Nueva implementación"** (si es la primera vez) o el ícono ⚙️ y luego "Nueva implementación"
3. En la ventana que aparece:
   - **Tipo**: Selecciona "Aplicación web"
   - **Descripción**: Puedes poner "Sistema Gestión v1" (opcional)
   - **Ejecutar como**: Selecciona **"Yo"** (tu cuenta de Google)
   - **Quién tiene acceso**: Selecciona **"Cualquiera"** ⚠️ (MUY IMPORTANTE)
   - Haz clic en **"Desplegar"**
4. Si te pide autorización:
   - Haz clic en "Autorizar el acceso"
   - Selecciona tu cuenta
   - Haz clic en "Avanzado" → "Ir a [nombre del proyecto] (no seguro)"
   - Haz clic en "Permitir"
5. **¡IMPORTANTE!** Después del despliegue, verás una URL que comienza con:
   ```
   https://script.google.com/macros/s/AKfyc...
   ```
   **COPIA ESTA URL COMPLETA** - la necesitarás en el siguiente paso

---

## ✅ Paso 4: Configurar la URL en tu Aplicación

1. Abre el archivo `js/google-sheets.js` en tu proyecto
2. Busca las líneas 4-8:
   ```javascript
   config: {
       scriptUrl: '', // URL of your Google Apps Script Web App
       apiKey: '',
       spreadsheetId: ''
   },
   ```
3. Pega la URL que copiaste en el paso anterior dentro de las comillas:
   ```javascript
   config: {
       scriptUrl: 'https://script.google.com/macros/s/AKfyc.../exec', // ← Pega aquí tu URL
       apiKey: '',
       spreadsheetId: ''
   },
   ```
4. **Guarda** el archivo

---

## ✅ Paso 5: Probar

1. Abre `index.html` en tu navegador
2. Inicia sesión con:
   - Usuario: `admin`
   - Contraseña: `admin123`
   - Rol: `Administrador`
3. Navega por las diferentes secciones
4. Abre la consola del navegador (F12) para ver si hay errores

---

## 🔍 Solución de Problemas

### "Script URL not configured"
- Verifica que hayas pegado la URL en `js/google-sheets.js`
- La URL debe terminar en `/exec`

### Error de CORS o red
- Asegúrate de haber seleccionado **"Cualquiera"** en el acceso al desplegar
- Si ya desplegaste antes, crea una **"Nueva implementación"** con los permisos correctos

### "Hoja no encontrada"
- Verifica que los nombres de las hojas sean exactos (mayúsculas/minúsculas)
- Asegúrate de haber creado todas las hojas

### No se cargan los datos
- Revisa la consola del navegador (F12) para ver errores
- Verifica que las hojas tengan los encabezados correctos en la primera fila

---

## 📝 Datos de Prueba (Opcional)

Puedes agregar datos de ejemplo directamente en Google Sheets:

**En la hoja "Lavadoras"** (fila 2):
```
L001 | Lavadora 1 | disponible | 2024-01-15 | 2024-01-01
L002 | Lavadora 2 | disponible | 2024-01-10 | 2024-01-01
```

**En la hoja "Tarifas"** (fila 2):
```
T001 | Diaria | 50000 | 24 horas | TRUE | 2024-01-01
T002 | Semanal | 300000 | 7 días | TRUE | 2024-01-01
```

---

¡Listo! Tu sistema debería estar funcionando. 🎉
