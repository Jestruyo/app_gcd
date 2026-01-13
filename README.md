# Sistema de Gestión de Lavadoras

Sistema de gestión para el alquiler de lavadoras con integración a Google Sheets.

## Características

- **Menú lateral vertical** para navegación
- **Sistema de roles**: Administrador, Gestor de Cliente, Transportador
- **Integración con Google Sheets** para almacenamiento de datos
- **Interfaz moderna y responsive**

## Roles y Funcionalidades

### Administrador
- Ver inventario de lavadoras
- Gestionar tarifas de alquiler
- Gestionar usuarios con acceso a la plataforma
- Ver solicitudes de alquiler organizadas por hora de entrega
- Ver reportes financieros (ganancias, valores por cobrar, saldos, gastos)

### Gestor de Cliente
- Ingresar solicitudes de alquiler
- Ver disponibilidad en franjas horarias

### Transportador
- Confirmar recogidas
- Confirmar entregas
- Reportar pagos (completos/parciales, tipo: efectivo/transferencia/nequi)

## Estructura del Proyecto

```
app_gcd/
├── index.html              # Página de login
├── dashboard.html          # Dashboard principal
├── css/
│   └── main.css           # Estilos principales
├── js/
│   ├── auth.js            # Sistema de autenticación
│   ├── navigation.js      # Gestión de navegación
│   ├── dashboard.js       # Inicialización del dashboard
│   ├── admin.js           # Funcionalidades del administrador
│   ├── gestor.js          # Funcionalidades del gestor
│   ├── transportador.js   # Funcionalidades del transportador
│   └── google-sheets.js   # Integración con Google Sheets
└── README.md
```

## Configuración

### 1. Credenciales de Acceso (Demo)

Por defecto, el sistema incluye credenciales de prueba:

- **Administrador**: usuario: `admin`, contraseña: `admin123`
- **Gestor**: usuario: `gestor`, contraseña: `gestor123`
- **Transportador**: usuario: `transportador`, contraseña: `trans123`

⚠️ **Importante**: En producción, estas credenciales deben ser manejadas por un sistema de autenticación seguro.

### 2. Integración con Google Sheets

El sistema está diseñado para trabajar con Google Sheets a través de Google Apps Script. Necesitas configurar:

#### Opción A: Google Apps Script (Recomendado)

1. Crea una nueva hoja de cálculo en Google Sheets
2. Ve a **Extensiones > Apps Script**
3. Crea un script que maneje las peticiones GET y POST
4. Despliega el script como una **Web App**
5. Copia la URL de despliegue
6. Actualiza la URL en `js/google-sheets.js`:

```javascript
config: {
    scriptUrl: 'TU_URL_DE_GOOGLE_APPS_SCRIPT'
}
```

#### Estructura sugerida de Google Sheets

Puedes crear las siguientes hojas (sheets) en tu Google Sheet:

- **Lavadoras**: ID, Nombre, Estado, Última Mantención
- **Tarifas**: ID, Tipo, Precio, Duración, Activa
- **Usuarios**: Usuario, Rol, Email, Activo
- **Solicitudes**: ID, Cliente, Teléfono, Lavadora, Tarifa, Fecha/Hora Entrega, Dirección, Estado, Creado Por
- **Pagos**: ID, Solicitud ID, Monto, Tipo, Estado, Fecha, Reportado Por
- **Recogidas**: Solicitud ID, Fecha/Hora, Estado, Confirmado Por
- **Entregas**: Solicitud ID, Fecha/Hora, Estado, Confirmado Por

#### Ejemplo de Google Apps Script

```javascript
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const action = data.action;
  const params = data.data || {};
  
  const ss = SpreadsheetApp.openById('TU_SPREADSHEET_ID');
  
  try {
    let result;
    
    switch(action) {
      case 'createSolicitud':
        result = createSolicitud(ss, params);
        break;
      case 'getSolicitudes':
        result = getSolicitudes(ss);
        break;
      // Agregar más casos según sea necesario
      default:
        throw new Error('Acción no reconocida');
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({success: true, data: result}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.message}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function createSolicitud(ss, params) {
  const sheet = ss.getSheetByName('Solicitudes');
  const id = 'SOL' + Date.now();
  
  sheet.appendRow([
    id,
    params.clienteNombre,
    params.clienteTelefono,
    params.lavadora,
    params.tarifa,
    params.fechaEntrega + ' ' + params.horaEntrega,
    params.direccionEntrega,
    params.estado || 'pendiente',
    params.creadoPor,
    new Date()
  ]);
  
  return {id: id};
}

function getSolicitudes(ss) {
  const sheet = ss.getSheetByName('Solicitudes');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  
  const solicitudes = [];
  for (let i = 1; i < data.length; i++) {
    const row = {};
    headers.forEach((header, index) => {
      row[header.toLowerCase().replace(/\s/g, '')] = data[i][index];
    });
    solicitudes.push(row);
  }
  
  return solicitudes;
}
```

### 3. Configuración Local (Desarrollo)

Para desarrollo local, el sistema usa datos mock cuando no hay configuración de Google Sheets. Puedes probar todas las funcionalidades sin conectar a Google Sheets.

## Despliegue en GitHub Pages

1. Crea un repositorio en GitHub
2. Sube todos los archivos del proyecto
3. Ve a **Settings > Pages** en tu repositorio
4. Selecciona la rama `main` (o `master`) y la carpeta `/ (root)`
5. Guarda los cambios
6. Tu sitio estará disponible en `https://tu-usuario.github.io/app_gcd/`

### Notas para GitHub Pages

- GitHub Pages solo sirve archivos estáticos (HTML, CSS, JS)
- La autenticación actual es básica (localStorage) - en producción considera usar un servicio de autenticación
- Asegúrate de que la URL de Google Apps Script permita CORS si estás usando un dominio diferente

## Uso

1. Abre `index.html` en tu navegador (o accede a tu sitio en GitHub Pages)
2. Inicia sesión con las credenciales correspondientes a tu rol
3. Navega usando el menú lateral
4. Las acciones se guardarán en Google Sheets (si está configurado)

## Desarrollo

### Agregar nuevas funcionalidades

1. Agrega la nueva página en `navigation.js` (navItems)
2. Crea la función correspondiente en el módulo del rol (admin.js, gestor.js, o transportador.js)
3. Agrega la función correspondiente en `google-sheets.js` para la integración
4. Implementa la función en Google Apps Script si es necesario

## Notas de Seguridad

⚠️ **Importante para Producción**:

1. **Autenticación**: El sistema actual usa autenticación básica en el frontend. En producción, implementa autenticación del lado del servidor.

2. **Google Sheets API**: Si usas la API directamente (no Apps Script), nunca expongas tu API key en el código del frontend. Usa Apps Script como intermediario.

3. **CORS**: Configura adecuadamente CORS en tu Google Apps Script para permitir solo tu dominio.

4. **Validación**: Agrega validación tanto en el frontend como en el backend (Google Apps Script).

## Soporte

Para problemas o preguntas, revisa la documentación de Google Apps Script y Google Sheets API.
