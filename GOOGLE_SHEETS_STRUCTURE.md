# Estructura de Google Sheets

Este documento describe la estructura recomendada para las hojas de cálculo en Google Sheets.

## Hojas Requeridas

### 1. Lavadoras

| ID | Nombre | Estado | Última Mantención | Fecha Creación |
|----|--------|--------|-------------------|----------------|
| L001 | Lavadora 1 | disponible | 2024-01-15 | 2024-01-01 |
| L002 | Lavadora 2 | disponible | 2024-01-10 | 2024-01-01 |

**Estados posibles**: `disponible`, `en uso`, `mantención`

### 2. Tarifas

| ID | Tipo | Precio | Duración | Activa | Fecha Creación |
|----|------|--------|----------|--------|----------------|
| T001 | Diaria | 50000 | 24 horas | TRUE | 2024-01-01 |
| T002 | Semanal | 300000 | 7 días | TRUE | 2024-01-01 |

### 3. Usuarios

| Usuario | Rol | Email | Activo | Fecha Creación |
|---------|-----|-------|--------|----------------|
| admin | Administrador | admin@example.com | TRUE | 2024-01-01 |
| gestor1 | Gestor | gestor1@example.com | TRUE | 2024-01-01 |

**Roles posibles**: `Administrador`, `Gestor`, `Transportador`

### 4. Solicitudes

| ID | Cliente Nombre | Cliente Teléfono | Lavadora | Tarifa | Fecha/Hora Entrega | Dirección | Estado | Creado Por | Notas | Fecha Creación |
|----|----------------|------------------|----------|--------|-------------------|-----------|--------|------------|-------|----------------|
| SOL001 | Juan Pérez | 3001234567 | L001 | T001 | 2024-01-25 10:00 | Calle 123 | pendiente | gestor1 | | 2024-01-20 |

**Estados posibles**: `pendiente`, `confirmada`, `en proceso`, `completada`, `cancelada`

### 5. Pagos

| ID | Solicitud ID | Monto | Tipo | Estado | Notas | Reportado Por | Fecha |
|----|--------------|-------|------|--------|-------|---------------|-------|
| PAG001 | SOL001 | 50000 | efectivo | completo | | transportador1 | 2024-01-25 |

**Tipos posibles**: `efectivo`, `transferencia`, `nequi`
**Estados posibles**: `completo`, `parcial`

### 6. Recogidas (Opcional)

Si deseas mantener un registro separado de recogidas:

| Solicitud ID | Fecha/Hora | Estado | Confirmado Por | Fecha Creación |
|--------------|------------|--------|----------------|----------------|
| SOL001 | 2024-01-25 08:00 | completada | transportador1 | 2024-01-25 |

### 7. Entregas (Opcional)

Si deseas mantener un registro separado de entregas:

| Solicitud ID | Fecha/Hora | Estado | Confirmado Por | Fecha Creación |
|--------------|------------|--------|----------------|----------------|
| SOL001 | 2024-01-25 10:00 | completada | transportador1 | 2024-01-25 |

## Notas de Implementación

1. **IDs Únicos**: Los IDs se pueden generar automáticamente en Google Apps Script
2. **Fechas**: Usa formato ISO (YYYY-MM-DD) o el formato que prefieras, pero sé consistente
3. **Booleanos**: En Google Sheets, usa `TRUE`/`FALSE` para valores booleanos
4. **Nombres de Hojas**: Los nombres de las hojas deben coincidir exactamente con los usados en el código (case-sensitive)

## Formato de Datos Recomendado

- **Fechas**: `YYYY-MM-DD` (ej: 2024-01-25)
- **Fechas con Hora**: `YYYY-MM-DD HH:MM` (ej: 2024-01-25 10:00)
- **Precios/Montos**: Números sin formato de moneda (ej: 50000 en lugar de $50,000)
- **Teléfonos**: Como texto (ej: "3001234567")

## Configuración Inicial

1. Crea una nueva hoja de cálculo en Google Sheets
2. Crea cada una de las hojas mencionadas arriba
3. Agrega los encabezados (primera fila) con los nombres de columna exactos
4. Opcionalmente, agrega algunos datos de ejemplo para probar
5. Configura el Google Apps Script con el código proporcionado en `google-apps-script-example.gs`
