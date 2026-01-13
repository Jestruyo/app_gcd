# Configuración Paso a Paso - Google Sheets y Apps Script

## Tu ID de Hoja de Cálculo
**ID**: `1UrGpL-S3eV1wzhrGKnG6EP-xwsU3wHnvh2MYewoSR4U`

## Paso 1: Configurar las Hojas en Google Sheets

1. Abre tu hoja de cálculo: https://docs.google.com/spreadsheets/d/1UrGpL-S3eV1wzhrGKnG6EP-xwsU3wHnvh2MYewoSR4U/edit

2. Crea las siguientes hojas (haciendo clic en el "+" en la parte inferior):

   ### Hoja 1: "Lavadoras"
   En la primera fila (A1:E1), escribe estos encabezados:
   ```
   ID | Nombre | Estado | Última Mantención | Fecha Creación
   ```

   ### Hoja 2: "Tarifas"
   En la primera fila (A1:F1):
   ```
   ID | Tipo | Precio | Duración | Activa | Fecha Creación
   ```

   ### Hoja 3: "Usuarios"
   En la primera fila (A1:E1):
   ```
   Usuario | Rol | Email | Activo | Fecha Creación
   ```

   ### Hoja 4: "Solicitudes"
   En la primera fila (A1:K1):
   ```
   ID | Cliente Nombre | Cliente Teléfono | Lavadora | Tarifa | Fecha/Hora Entrega | Dirección | Estado | Creado Por | Notas | Fecha Creación
   ```

   ### Hoja 5: "Pagos"
   En la primera fila (A1:H1):
   ```
   ID | Solicitud ID | Monto | Tipo | Estado | Notas | Reportado Por | Fecha
   ```

   ### Hoja 6: "Recogidas" (Opcional)
   En la primera fila (A1:E1):
   ```
   Solicitud ID | Fecha/Hora | Estado | Confirmado Por | Fecha Creación
   ```

   ### Hoja 7: "Entregas" (Opcional)
   En la primera fila (A1:E1):
   ```
   Solicitud ID | Fecha/Hora | Estado | Confirmado Por | Fecha Creación
   ```

3. **IMPORTANTE**: Los nombres de las hojas deben ser **exactamente** como se muestra arriba (con mayúsculas/minúsculas iguales).

## Paso 2: Configurar Google Apps Script

1. En Google Apps Script, asegúrate de que el código tenga el ID correcto (ya está actualizado):
   ```javascript
   const SPREADSHEET_ID = '1UrGpL-S3eV1wzhrGKnG6EP-xwsU3wHnvh2MYewoSR4U';
   ```

2. **Guardar el proyecto**: Haz clic en el icono de guardar (💾) o presiona `Ctrl+S` (Windows) / `Cmd+S` (Mac)

3. **Primera autorización** (si es necesario):
   - Haz clic en "Ejecutar" (▶️) en la parte superior
   - Selecciona la función `doPost` (o cualquier función)
   - Google te pedirá autorización. Haz clic en "Revisar permisos"
   - Selecciona tu cuenta
   - Haz clic en "Avanzado" y luego "Ir a [nombre del proyecto] (no seguro)"
   - Haz clic en "Permitir"

## Paso 3: Desplegar como Web App

1. En Google Apps Script, haz clic en **"Desplegar"** (botón azul en la esquina superior derecha)
   - Si es la primera vez, verás "Nueva implementación"
   - Si ya hay implementaciones anteriores, haz clic en el ícono de configuración ⚙️ y selecciona "Nueva implementación"

2. Configura la implementación:
   - **Tipo**: Selecciona "Aplicación web"
   - **Descripción**: Puedes poner "Sistema de Gestión - v1" (opcional)
   - **Ejecutar como**: Selecciona "Yo" (tu cuenta)
   - **Quién tiene acceso**: Selecciona **"Cualquiera"** (importante para que funcione desde GitHub Pages)
   - Haz clic en **"Desplegar"**

3. **Autorizar acceso** (si es necesario):
   - Haz clic en "Autorizar el acceso"
   - Selecciona tu cuenta
   - Haz clic en "Avanzado" y luego "Ir a [nombre del proyecto] (no seguro)"
   - Haz clic en "Permitir"

4. **Copia la URL de despliegue**:
   - Después del despliegue, verás una URL que comienza con:
     ```
     https://script.google.com/macros/s/...
     ```
   - **Copia esta URL completa** - la necesitarás en el siguiente paso

## Paso 4: Configurar la Aplicación Web

1. Abre el archivo `js/google-sheets.js` en tu proyecto

2. Busca la sección de configuración (alrededor de la línea 5):
   ```javascript
   config: {
       scriptUrl: '', // URL de tu Google Apps Script Web App
       ...
   }
   ```

3. Pega la URL que copiaste en el paso anterior:
   ```javascript
   config: {
       scriptUrl: 'https://script.google.com/macros/s/TU_ID_AQUI/exec',
       ...
   }
   ```

4. Guarda el archivo

## Paso 5: Probar la Conexión

1. Abre `index.html` en tu navegador
2. Inicia sesión con cualquier rol (por ejemplo: admin / admin123)
3. Intenta crear una solicitud o ver datos
4. Revisa la consola del navegador (F12) para ver si hay errores

## Solución de Problemas

### Error: "Script URL not configured"
- Asegúrate de haber pegado la URL en `js/google-sheets.js`
- Verifica que la URL esté completa (debe terminar en `/exec`)

### Error: "CORS" o errores de red
- Verifica que en el despliegue de Apps Script hayas seleccionado "Cualquiera" como acceso
- Si ya desplegaste antes, necesitas crear una "Nueva implementación" para que los cambios de permisos surtan efecto

### Error: "Hoja no encontrada"
- Verifica que los nombres de las hojas sean exactos (mayúsculas/minúsculas)
- Asegúrate de haber creado todas las hojas requeridas

### Error de autorización
- Ve a Apps Script y autoriza manualmente ejecutando cualquier función
- Verifica que hayas dado permisos a la aplicación web al desplegarla

## Datos de Prueba (Opcional)

Puedes agregar algunos datos de ejemplo directamente en Google Sheets para probar:

### En la hoja "Lavadoras":
```
L001 | Lavadora 1 | disponible | 2024-01-15 | 2024-01-01
L002 | Lavadora 2 | disponible | 2024-01-10 | 2024-01-01
```

### En la hoja "Tarifas":
```
T001 | Diaria | 50000 | 24 horas | TRUE | 2024-01-01
T002 | Semanal | 300000 | 7 días | TRUE | 2024-01-01
```

¡Listo! Una vez completados estos pasos, tu aplicación estará conectada a Google Sheets.
