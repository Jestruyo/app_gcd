/**
 * Google Apps Script para Sistema de Gestión de Lavadoras
 * 
 * INSTRUCCIONES:
 * 1. Crea una nueva hoja de cálculo en Google Sheets
 * 2. Ve a Extensiones > Apps Script
 * 3. Pega este código
 * 4. Reemplaza 'TU_SPREADSHEET_ID' con el ID de tu hoja de cálculo
 * 5. Crea las hojas (sheets) necesarias en tu hoja de cálculo:
 *    - Lavadoras
 *    - Tarifas
 *    - Usuarios
 *    - Solicitudes
 *    - Pagos
 *    - Recogidas
 *    - Entregas
 * 6. Despliega el script como Web App (Desplegar > Nueva implementación)
 * 7. Configura: Ejecutar como: Yo, Quién tiene acceso: Cualquiera
 * 8. Copia la URL de despliegue y úsala en js/google-sheets.js
 */

// Configuración
const SPREADSHEET_ID = '1UrGpL-S3eV1wzhrGKnG6EP-xwsU3wHnvh2MYewoSR4U'; // ID de tu hoja de cálculo
const SPREADSHEET = SpreadsheetApp.openById(SPREADSHEET_ID);

/**
 * Función principal para manejar peticiones POST
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    const params = data.data || {};
    
    let result;
    
    switch(action) {
      // Solicitudes
      case 'createSolicitud':
        result = createSolicitud(params);
        break;
      case 'getSolicitudes':
        result = getSolicitudes();
        break;
        
      // Lavadoras
      case 'getLavadoras':
        result = getLavadoras();
        break;
      case 'createLavadora':
        result = createLavadora(params);
        break;
      case 'updateLavadora':
        result = updateLavadora(params);
        break;
        
      // Tarifas
      case 'getTarifas':
        result = getTarifas();
        break;
      case 'createTarifa':
        result = createTarifa(params);
        break;
      case 'updateTarifa':
        result = updateTarifa(params);
        break;
        
      // Usuarios
      case 'getUsuarios':
        result = getUsuarios();
        break;
      case 'createUsuario':
        result = createUsuario(params);
        break;
      case 'updateUsuario':
        result = updateUsuario(params);
        break;
        
      // Pagos
      case 'reportarPago':
        result = reportarPago(params);
        break;
      case 'getPagos':
        result = getPagos();
        break;
        
      // Recogidas y Entregas
      case 'getRecogidasPendientes':
        result = getRecogidasPendientes();
        break;
      case 'confirmarRecogida':
        result = confirmarRecogida(params);
        break;
      case 'getEntregasPendientes':
        result = getEntregasPendientes();
        break;
      case 'confirmarEntrega':
        result = confirmarEntrega(params);
        break;
        
      // Dashboard y Reportes
      case 'getDashboardData':
        result = getDashboardData();
        break;
      case 'getGestorDashboard':
        result = getGestorDashboard();
        break;
      case 'getTransportadorDashboard':
        result = getTransportadorDashboard();
        break;
      case 'getReportesFinancieros':
        result = getReportesFinancieros(params.periodo || 'mes');
        break;
      case 'getDisponibilidad':
        result = getDisponibilidad(params.fecha);
        break;
      case 'getSolicitudesParaPago':
        result = getSolicitudesParaPago();
        break;
        
      default:
        throw new Error('Acción no reconocida: ' + action);
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({success: true, data: result}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false, 
        error: error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Función para manejar peticiones GET (opcional)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({message: 'Use POST requests'}))
    .setMimeType(ContentService.MimeType.JSON);
}

// ===== FUNCIONES DE SOLICITUDES =====

function createSolicitud(params) {
  const sheet = SPREADSHEET.getSheetByName('Solicitudes');
  if (!sheet) throw new Error('Hoja "Solicitudes" no encontrada');
  
  const id = 'SOL' + Date.now();
  const fechaHora = params.fechaEntrega + ' ' + params.horaEntrega;
  
  sheet.appendRow([
    id,
    params.clienteNombre,
    params.clienteTelefono,
    params.lavadora,
    params.tarifa,
    fechaHora,
    params.direccionEntrega,
    params.estado || 'pendiente',
    params.creadoPor || '',
    params.notas || '',
    new Date()
  ]);
  
  return {id: id};
}

function getSolicitudes() {
  return getSheetData('Solicitudes');
}

// ===== FUNCIONES DE LAVADORAS =====

function getLavadoras() {
  return getSheetData('Lavadoras');
}

function createLavadora(params) {
  const sheet = SPREADSHEET.getSheetByName('Lavadoras');
  if (!sheet) throw new Error('Hoja "Lavadoras" no encontrada');
  
  const id = 'L' + String(sheet.getLastRow()).padStart(3, '0');
  sheet.appendRow([
    id,
    params.nombre,
    params.estado || 'disponible',
    params.ultimaMantencion || '',
    new Date()
  ]);
  
  return {id: id};
}

function updateLavadora(params) {
  const sheet = SPREADSHEET.getSheetByName('Lavadoras');
  if (!sheet) throw new Error('Hoja "Lavadoras" no encontrada');
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idIndex = headers.indexOf('ID');
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][idIndex] === params.id) {
      // Actualizar fila
      if (params.nombre) sheet.getRange(i + 1, headers.indexOf('Nombre') + 1).setValue(params.nombre);
      if (params.estado) sheet.getRange(i + 1, headers.indexOf('Estado') + 1).setValue(params.estado);
      return {success: true};
    }
  }
  
  throw new Error('Lavadora no encontrada');
}

// ===== FUNCIONES DE TARIFAS =====

function getTarifas() {
  return getSheetData('Tarifas');
}

function createTarifa(params) {
  const sheet = SPREADSHEET.getSheetByName('Tarifas');
  if (!sheet) throw new Error('Hoja "Tarifas" no encontrada');
  
  const id = 'T' + String(sheet.getLastRow()).padStart(3, '0');
  sheet.appendRow([
    id,
    params.tipo,
    params.precio,
    params.duracion,
    params.activa !== false,
    new Date()
  ]);
  
  return {id: id};
}

function updateTarifa(params) {
  // Similar a updateLavadora
  return {success: true};
}

// ===== FUNCIONES DE USUARIOS =====

function getUsuarios() {
  return getSheetData('Usuarios');
}

function createUsuario(params) {
  const sheet = SPREADSHEET.getSheetByName('Usuarios');
  if (!sheet) throw new Error('Hoja "Usuarios" no encontrada');
  
  sheet.appendRow([
    params.usuario,
    params.rol,
    params.email,
    params.activo !== false,
    new Date()
  ]);
  
  return {success: true};
}

function updateUsuario(params) {
  return {success: true};
}

// ===== FUNCIONES DE PAGOS =====

function reportarPago(params) {
  const sheet = SPREADSHEET.getSheetByName('Pagos');
  if (!sheet) throw new Error('Hoja "Pagos" no encontrada');
  
  const id = 'PAG' + Date.now();
  sheet.appendRow([
    id,
    params.solicitudId,
    params.monto,
    params.tipo,
    params.estado,
    params.notas || '',
    params.reportadoPor || '',
    new Date(params.fecha || new Date())
  ]);
  
  return {id: id};
}

function getPagos() {
  return getSheetData('Pagos');
}

// ===== FUNCIONES DE RECOGIDAS Y ENTREGAS =====

function getRecogidasPendientes() {
  const solicitudes = getSolicitudes();
  return solicitudes.filter(s => s.estado === 'pendiente' || s.estado === 'confirmada');
}

function confirmarRecogida(params) {
  // Actualizar estado de solicitud o crear registro en hoja Recogidas
  return {success: true};
}

function getEntregasPendientes() {
  // Similar a getRecogidasPendientes
  return [];
}

function confirmarEntrega(params) {
  return {success: true};
}

// ===== FUNCIONES DE DASHBOARD Y REPORTES =====

function getDashboardData() {
  const lavadoras = getLavadoras();
  const solicitudes = getSolicitudes();
  const pagos = getPagos();
  
  const gananciasTotales = pagos
    .filter(p => p.estado === 'completo')
    .reduce((sum, p) => sum + (parseFloat(p.monto) || 0), 0);
  
  const porCobrar = solicitudes
    .filter(s => s.estado !== 'completada' && s.estado !== 'cancelada')
    .length * 50000; // Valor estimado, ajustar según lógica de negocio
  
  return {
    totalLavadoras: lavadoras.length,
    gananciasTotales: gananciasTotales,
    porCobrar: porCobrar,
    solicitudesPendientes: solicitudes.filter(s => s.estado === 'pendiente').length
  };
}

function getGestorDashboard() {
  const solicitudes = getSolicitudes();
  return {
    solicitudesCreadas: solicitudes.length,
    solicitudesConfirmadas: solicitudes.filter(s => s.estado === 'confirmada').length
  };
}

function getTransportadorDashboard() {
  return {
    recogidasPendientes: 0,
    entregasPendientes: 0
  };
}

function getReportesFinancieros(periodo) {
  const pagos = getPagos();
  
  const nequi = pagos
    .filter(p => p.tipo === 'nequi' && p.estado === 'completo')
    .reduce((sum, p) => sum + (parseFloat(p.monto) || 0), 0);
  
  const efectivo = pagos
    .filter(p => p.tipo === 'efectivo' && p.estado === 'completo')
    .reduce((sum, p) => sum + (parseFloat(p.monto) || 0), 0);
  
  const ganancias = pagos
    .filter(p => p.estado === 'completo')
    .reduce((sum, p) => sum + (parseFloat(p.monto) || 0), 0);
  
  return {
    gananciasTotales: ganancias,
    porCobrar: 0,
    saldosNequi: nequi,
    saldosEfectivo: efectivo,
    gastos: 0
  };
}

function getDisponibilidad(fecha) {
  const lavadoras = getLavadoras();
  const solicitudes = getSolicitudes();
  
  const totalLavadoras = lavadoras.filter(l => l.estado === 'disponible').length;
  
  // Agrupar solicitudes por hora
  const disponibilidad = {};
  for (let h = 8; h <= 20; h++) {
    const hora = String(h).padStart(2, '0') + ':00';
    const ocupadas = solicitudes.filter(s => {
      if (s.fechaHoraEntrega) {
        const [fechaSol, horaSol] = s.fechaHoraEntrega.split(' ');
        return fechaSol === fecha && horaSol && horaSol.startsWith(hora.substring(0, 2));
      }
      return false;
    }).length;
    
    disponibilidad[hora] = {
      disponibles: Math.max(0, totalLavadoras - ocupadas),
      total: totalLavadoras
    };
  }
  
  disponibilidad.totalLavadoras = totalLavadoras;
  return disponibilidad;
}

function getSolicitudesParaPago() {
  return getSolicitudes().filter(s => s.estado !== 'cancelada');
}

// ===== FUNCIÓN AUXILIAR =====

/**
 * Obtiene todos los datos de una hoja y los convierte a objetos
 */
function getSheetData(sheetName) {
  const sheet = SPREADSHEET.getSheetByName(sheetName);
  if (!sheet) return [];
  
  const data = sheet.getDataRange().getValues();
  if (data.length < 2) return [];
  
  const headers = data[0].map(h => String(h).toLowerCase().replace(/\s+/g, ''));
  const rows = [];
  
  for (let i = 1; i < data.length; i++) {
    const row = {};
    headers.forEach((header, index) => {
      row[header] = data[i][index];
    });
    rows.push(row);
  }
  
  return rows;
}
