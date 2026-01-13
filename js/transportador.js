// Transportador Module
const Transportador = {
    loadPage(pageId, container) {
        switch(pageId) {
            case 'dashboard':
                this.loadDashboard(container);
                break;
            case 'recogidas':
                this.loadRecogidas(container);
                break;
            case 'entregas':
                this.loadEntregas(container);
                break;
            case 'pagos':
                this.loadPagos(container);
                break;
            default:
                this.loadDashboard(container);
        }
    },

    loadDashboard(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2>Panel del Transportador</h2>
                </div>
                <div class="card-body">
                    <p>Desde aquí puede gestionar recogidas, entregas y reportar pagos.</p>
                    <div class="grid" style="margin-top: 24px;">
                        <div class="stats-card">
                            <h3>Recogidas Pendientes</h3>
                            <div class="value" id="recogidasPendientes">0</div>
                        </div>
                        <div class="stats-card warning">
                            <h3>Entregas Pendientes</h3>
                            <div class="value" id="entregasPendientes">0</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        this.loadDashboardData();
    },

    async loadDashboardData() {
        try {
            const data = await GoogleSheets.getTransportadorDashboard();
            if (data) {
                document.getElementById('recogidasPendientes').textContent = data.recogidasPendientes || 0;
                document.getElementById('entregasPendientes').textContent = data.entregasPendientes || 0;
            }
        } catch (error) {
            console.error('Error loading transportador dashboard:', error);
        }
    },

    loadRecogidas(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2>Confirmar Recogidas</h2>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table id="recogidasTable">
                            <thead>
                                <tr>
                                    <th>ID Solicitud</th>
                                    <th>Cliente</th>
                                    <th>Lavadora</th>
                                    <th>Dirección</th>
                                    <th>Fecha/Hora</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="recogidasTableBody">
                                <tr><td colspan="7" class="loading">Cargando...</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        this.loadRecogidasData();
    },

    async loadRecogidasData() {
        try {
            const recogidas = await GoogleSheets.getRecogidasPendientes();
            const tbody = document.getElementById('recogidasTableBody');
            
            if (recogidas && recogidas.length > 0) {
                tbody.innerHTML = recogidas.map(rec => `
                    <tr>
                        <td>${rec.solicitudId || ''}</td>
                        <td>${rec.cliente || ''}</td>
                        <td>${rec.lavadora || ''}</td>
                        <td>${rec.direccion || ''}</td>
                        <td>${rec.fechaHora || ''}</td>
                        <td><span class="badge badge-warning">${rec.estado || 'Pendiente'}</span></td>
                        <td>
                            <button class="btn btn-success" onclick="Transportador.confirmarRecogida('${rec.solicitudId}')">Confirmar</button>
                        </td>
                    </tr>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="7">No hay recogidas pendientes</td></tr>';
            }
        } catch (error) {
            console.error('Error loading recogidas:', error);
            document.getElementById('recogidasTableBody').innerHTML = '<tr><td colspan="7">Error al cargar datos</td></tr>';
        }
    },

    async confirmarRecogida(solicitudId) {
        if (!confirm('¿Confirmar recogida de esta solicitud?')) return;

        try {
            const resultado = await GoogleSheets.confirmarRecogida(solicitudId);
            if (resultado) {
                alert('Recogida confirmada exitosamente');
                this.loadRecogidasData();
            } else {
                throw new Error('Error al confirmar la recogida');
            }
        } catch (error) {
            console.error('Error confirming recogida:', error);
            alert('Error al confirmar la recogida');
        }
    },

    loadEntregas(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2>Confirmar Entregas</h2>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table id="entregasTable">
                            <thead>
                                <tr>
                                    <th>ID Solicitud</th>
                                    <th>Cliente</th>
                                    <th>Lavadora</th>
                                    <th>Dirección</th>
                                    <th>Fecha/Hora</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="entregasTableBody">
                                <tr><td colspan="7" class="loading">Cargando...</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        this.loadEntregasData();
    },

    async loadEntregasData() {
        try {
            const entregas = await GoogleSheets.getEntregasPendientes();
            const tbody = document.getElementById('entregasTableBody');
            
            if (entregas && entregas.length > 0) {
                tbody.innerHTML = entregas.map(ent => `
                    <tr>
                        <td>${ent.solicitudId || ''}</td>
                        <td>${ent.cliente || ''}</td>
                        <td>${ent.lavadora || ''}</td>
                        <td>${ent.direccion || ''}</td>
                        <td>${ent.fechaHora || ''}</td>
                        <td><span class="badge badge-warning">${ent.estado || 'Pendiente'}</span></td>
                        <td>
                            <button class="btn btn-success" onclick="Transportador.confirmarEntrega('${ent.solicitudId}')">Confirmar</button>
                        </td>
                    </tr>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="7">No hay entregas pendientes</td></tr>';
            }
        } catch (error) {
            console.error('Error loading entregas:', error);
            document.getElementById('entregasTableBody').innerHTML = '<tr><td colspan="7">Error al cargar datos</td></tr>';
        }
    },

    async confirmarEntrega(solicitudId) {
        if (!confirm('¿Confirmar entrega de esta solicitud?')) return;

        try {
            const resultado = await GoogleSheets.confirmarEntrega(solicitudId);
            if (resultado) {
                alert('Entrega confirmada exitosamente');
                this.loadEntregasData();
            } else {
                throw new Error('Error al confirmar la entrega');
            }
        } catch (error) {
            console.error('Error confirming entrega:', error);
            alert('Error al confirmar la entrega');
        }
    },

    loadPagos(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2>Reportar Pagos</h2>
                </div>
                <div class="card-body">
                    <form id="pagoForm" onsubmit="Transportador.submitPago(event)">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="solicitudIdPago">ID Solicitud *</label>
                                <select id="solicitudIdPago" name="solicitudIdPago" required>
                                    <option value="">Seleccione una solicitud</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="montoPago">Monto *</label>
                                <input type="number" id="montoPago" name="montoPago" step="0.01" min="0" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="tipoPago">Tipo de Pago *</label>
                                <select id="tipoPago" name="tipoPago" required>
                                    <option value="">Seleccione tipo de pago</option>
                                    <option value="efectivo">Efectivo</option>
                                    <option value="transferencia">Transferencia</option>
                                    <option value="nequi">Nequi</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="estadoPago">Estado del Pago *</label>
                                <select id="estadoPago" name="estadoPago" required>
                                    <option value="">Seleccione estado</option>
                                    <option value="completo">Completo</option>
                                    <option value="parcial">Parcial</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="notasPago">Notas (opcional)</label>
                            <textarea id="notasPago" name="notasPago" rows="3"></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" onclick="Transportador.cancelarPago()">Cancelar</button>
                            <button type="submit" class="btn btn-primary">Reportar Pago</button>
                        </div>
                    </form>
                    <div id="pagoMessage" style="margin-top: 20px;"></div>
                </div>
            </div>
            <div class="card" style="margin-top: 24px;">
                <div class="card-header">
                    <h2>Historial de Pagos</h2>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table id="pagosTable">
                            <thead>
                                <tr>
                                    <th>ID Solicitud</th>
                                    <th>Monto</th>
                                    <th>Tipo</th>
                                    <th>Estado</th>
                                    <th>Fecha</th>
                                </tr>
                            </thead>
                            <tbody id="pagosTableBody">
                                <tr><td colspan="5" class="loading">Cargando...</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        this.loadPagosData();
        this.loadSolicitudesParaPago();
    },

    async loadSolicitudesParaPago() {
        try {
            const solicitudes = await GoogleSheets.getSolicitudesParaPago();
            const select = document.getElementById('solicitudIdPago');
            if (solicitudes && solicitudes.length > 0) {
                select.innerHTML = '<option value="">Seleccione una solicitud</option>' +
                    solicitudes.map(sol => 
                        `<option value="${sol.id}">${sol.id} - ${sol.cliente} - $${sol.montoTotal || 0}</option>`
                    ).join('');
            }
        } catch (error) {
            console.error('Error loading solicitudes for payment:', error);
        }
    },

    async loadPagosData() {
        try {
            const pagos = await GoogleSheets.getPagos();
            const tbody = document.getElementById('pagosTableBody');
            
            if (pagos && pagos.length > 0) {
                tbody.innerHTML = pagos.map(pago => `
                    <tr>
                        <td>${pago.solicitudId || ''}</td>
                        <td>$${pago.monto || 0}</td>
                        <td><span class="badge badge-info">${pago.tipo || ''}</span></td>
                        <td><span class="badge badge-${pago.estado === 'completo' ? 'success' : 'warning'}">${pago.estado || ''}</span></td>
                        <td>${pago.fecha || ''}</td>
                    </tr>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="5">No hay pagos registrados</td></tr>';
            }
        } catch (error) {
            console.error('Error loading pagos:', error);
            document.getElementById('pagosTableBody').innerHTML = '<tr><td colspan="5">Error al cargar datos</td></tr>';
        }
    },

    async submitPago(event) {
        event.preventDefault();
        const messageDiv = document.getElementById('pagoMessage');
        
        const formData = {
            solicitudId: document.getElementById('solicitudIdPago').value,
            monto: parseFloat(document.getElementById('montoPago').value),
            tipo: document.getElementById('tipoPago').value,
            estado: document.getElementById('estadoPago').value,
            notas: document.getElementById('notasPago').value,
            reportadoPor: Auth.getCurrentUser(),
            fecha: new Date().toISOString()
        };

        try {
            const resultado = await GoogleSheets.reportarPago(formData);
            if (resultado) {
                messageDiv.innerHTML = '<div class="error-message" style="background-color: #d1fae5; color: #065f46;">Pago reportado exitosamente</div>';
                document.getElementById('pagoForm').reset();
                this.loadPagosData();
                this.loadSolicitudesParaPago();
                setTimeout(() => {
                    messageDiv.innerHTML = '';
                }, 5000);
            } else {
                throw new Error('Error al reportar el pago');
            }
        } catch (error) {
            console.error('Error submitting pago:', error);
            messageDiv.innerHTML = '<div class="error-message">Error al reportar el pago. Por favor intente nuevamente.</div>';
        }
    },

    cancelarPago() {
        if (confirm('¿Está seguro que desea cancelar? Se perderán los datos ingresados.')) {
            document.getElementById('pagoForm').reset();
            document.getElementById('pagoMessage').innerHTML = '';
        }
    }
};
