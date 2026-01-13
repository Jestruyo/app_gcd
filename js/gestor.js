// Gestor de Cliente Module
const Gestor = {
    loadPage(pageId, container) {
        switch(pageId) {
            case 'dashboard':
                this.loadDashboard(container);
                break;
            case 'nueva-solicitud':
                this.loadNuevaSolicitud(container);
                break;
            case 'disponibilidad':
                this.loadDisponibilidad(container);
                break;
            default:
                this.loadDashboard(container);
        }
    },

    loadDashboard(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2>Panel del Gestor de Cliente</h2>
                </div>
                <div class="card-body">
                    <p>Bienvenido. Desde aquí puede crear nuevas solicitudes de alquiler y consultar la disponibilidad de lavadoras.</p>
                    <div class="grid" style="margin-top: 24px;">
                        <div class="stats-card">
                            <h3>Solicitudes Creadas</h3>
                            <div class="value" id="solicitudesCreadas">0</div>
                        </div>
                        <div class="stats-card success">
                            <h3>Solicitudes Confirmadas</h3>
                            <div class="value" id="solicitudesConfirmadas">0</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        this.loadDashboardData();
    },

    async loadDashboardData() {
        try {
            const data = await GoogleSheets.getGestorDashboard();
            if (data) {
                document.getElementById('solicitudesCreadas').textContent = data.solicitudesCreadas || 0;
                document.getElementById('solicitudesConfirmadas').textContent = data.solicitudesConfirmadas || 0;
            }
        } catch (error) {
            console.error('Error loading gestor dashboard:', error);
        }
    },

    loadNuevaSolicitud(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2>Nueva Solicitud de Alquiler</h2>
                </div>
                <div class="card-body">
                    <form id="nuevaSolicitudForm" onsubmit="Gestor.submitSolicitud(event)">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="clienteNombre">Nombre del Cliente *</label>
                                <input type="text" id="clienteNombre" name="clienteNombre" required>
                            </div>
                            <div class="form-group">
                                <label for="clienteTelefono">Teléfono del Cliente *</label>
                                <input type="tel" id="clienteTelefono" name="clienteTelefono" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="lavadora">Lavadora *</label>
                                <select id="lavadora" name="lavadora" required>
                                    <option value="">Seleccione una lavadora</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="tarifa">Tarifa *</label>
                                <select id="tarifa" name="tarifa" required>
                                    <option value="">Seleccione una tarifa</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="fechaEntrega">Fecha de Entrega *</label>
                                <input type="date" id="fechaEntrega" name="fechaEntrega" required>
                            </div>
                            <div class="form-group">
                                <label for="horaEntrega">Hora de Entrega *</label>
                                <input type="time" id="horaEntrega" name="horaEntrega" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="direccionEntrega">Dirección de Entrega *</label>
                                <textarea id="direccionEntrega" name="direccionEntrega" rows="3" required></textarea>
                            </div>
                            <div class="form-group">
                                <label for="notas">Notas Adicionales</label>
                                <textarea id="notas" name="notas" rows="3"></textarea>
                            </div>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" onclick="Gestor.cancelarSolicitud()">Cancelar</button>
                            <button type="submit" class="btn btn-primary">Crear Solicitud</button>
                        </div>
                    </form>
                    <div id="solicitudMessage" style="margin-top: 20px;"></div>
                </div>
            </div>
        `;
        this.loadFormData();
    },

    async loadFormData() {
        try {
            // Load lavadoras
            const lavadoras = await GoogleSheets.getLavadoras();
            const lavadoraSelect = document.getElementById('lavadora');
            if (lavadoras && lavadoras.length > 0) {
                lavadoraSelect.innerHTML = '<option value="">Seleccione una lavadora</option>' +
                    lavadoras.filter(l => l.estado === 'disponible').map(l => 
                        `<option value="${l.id}">${l.nombre}</option>`
                    ).join('');
            }

            // Load tarifas
            const tarifas = await GoogleSheets.getTarifas();
            const tarifaSelect = document.getElementById('tarifa');
            if (tarifas && tarifas.length > 0) {
                tarifaSelect.innerHTML = '<option value="">Seleccione una tarifa</option>' +
                    tarifas.filter(t => t.activa).map(t => 
                        `<option value="${t.id}">${t.tipo} - $${t.precio}</option>`
                    ).join('');
            }

            // Set minimum date to today
            const fechaEntrega = document.getElementById('fechaEntrega');
            if (fechaEntrega) {
                fechaEntrega.min = new Date().toISOString().split('T')[0];
            }
        } catch (error) {
            console.error('Error loading form data:', error);
        }
    },

    async submitSolicitud(event) {
        event.preventDefault();
        const messageDiv = document.getElementById('solicitudMessage');
        
        const formData = {
            clienteNombre: document.getElementById('clienteNombre').value,
            clienteTelefono: document.getElementById('clienteTelefono').value,
            lavadora: document.getElementById('lavadora').value,
            tarifa: document.getElementById('tarifa').value,
            fechaEntrega: document.getElementById('fechaEntrega').value,
            horaEntrega: document.getElementById('horaEntrega').value,
            direccionEntrega: document.getElementById('direccionEntrega').value,
            notas: document.getElementById('notas').value,
            estado: 'pendiente',
            creadoPor: Auth.getCurrentUser(),
            fechaCreacion: new Date().toISOString()
        };

        try {
            const resultado = await GoogleSheets.createSolicitud(formData);
            if (resultado) {
                messageDiv.innerHTML = '<div class="error-message" style="background-color: #d1fae5; color: #065f46;">Solicitud creada exitosamente</div>';
                document.getElementById('nuevaSolicitudForm').reset();
                setTimeout(() => {
                    messageDiv.innerHTML = '';
                }, 5000);
            } else {
                throw new Error('Error al crear la solicitud');
            }
        } catch (error) {
            console.error('Error submitting solicitud:', error);
            messageDiv.innerHTML = '<div class="error-message">Error al crear la solicitud. Por favor intente nuevamente.</div>';
        }
    },

    cancelarSolicitud() {
        if (confirm('¿Está seguro que desea cancelar? Se perderán los datos ingresados.')) {
            document.getElementById('nuevaSolicitudForm').reset();
            document.getElementById('solicitudMessage').innerHTML = '';
        }
    },

    loadDisponibilidad(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2>Disponibilidad de Servicio</h2>
                </div>
                <div class="card-body">
                    <div class="form-group">
                        <label>Seleccione una fecha:</label>
                        <input type="date" id="fechaDisponibilidad" onchange="Gestor.loadDisponibilidadData()">
                    </div>
                    <div id="disponibilidadContent">
                        <p>Seleccione una fecha para ver la disponibilidad</p>
                    </div>
                </div>
            </div>
        `;
        
        // Set minimum date to today
        const fechaInput = document.getElementById('fechaDisponibilidad');
        if (fechaInput) {
            fechaInput.min = new Date().toISOString().split('T')[0];
            fechaInput.value = new Date().toISOString().split('T')[0];
            this.loadDisponibilidadData();
        }
    },

    async loadDisponibilidadData() {
        const fecha = document.getElementById('fechaDisponibilidad')?.value;
        if (!fecha) return;

        const contentDiv = document.getElementById('disponibilidadContent');
        contentDiv.innerHTML = '<div class="loading">Cargando disponibilidad...</div>';

        try {
            const disponibilidad = await GoogleSheets.getDisponibilidad(fecha);
            
            if (disponibilidad) {
                // Create hourly slots (8 AM to 8 PM)
                const horas = [];
                for (let h = 8; h <= 20; h++) {
                    horas.push(h.toString().padStart(2, '0') + ':00');
                }

                let html = `
                    <h3>Franjas Horarias Disponibles para ${fecha}</h3>
                    <div class="table-container" style="margin-top: 20px;">
                        <table>
                            <thead>
                                <tr>
                                    <th>Hora</th>
                                    <th>Lavadoras Disponibles</th>
                                    <th>Capacidad Total</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                `;

                horas.forEach(hora => {
                    const slot = disponibilidad[hora] || { disponibles: 0, total: disponibilidad.totalLavadoras || 0 };
                    const estado = slot.disponibles > 0 ? 'Disponible' : 'Ocupado';
                    const badgeClass = slot.disponibles > 0 ? 'success' : 'danger';
                    
                    html += `
                        <tr>
                            <td><strong>${hora}</strong></td>
                            <td>${slot.disponibles}</td>
                            <td>${slot.total}</td>
                            <td><span class="badge badge-${badgeClass}">${estado}</span></td>
                        </tr>
                    `;
                });

                html += `
                            </tbody>
                        </table>
                    </div>
                `;

                contentDiv.innerHTML = html;
            } else {
                contentDiv.innerHTML = '<p>No se pudo cargar la disponibilidad</p>';
            }
        } catch (error) {
            console.error('Error loading disponibilidad:', error);
            contentDiv.innerHTML = '<div class="error-message">Error al cargar la disponibilidad</div>';
        }
    }
};
