// Admin Module
const Admin = {
    loadPage(pageId, container) {
        switch(pageId) {
            case 'dashboard':
                this.loadDashboard(container);
                break;
            case 'inventario':
                this.loadInventario(container);
                break;
            case 'tarifas':
                this.loadTarifas(container);
                break;
            case 'usuarios':
                this.loadUsuarios(container);
                break;
            case 'solicitudes':
                this.loadSolicitudes(container);
                break;
            case 'reportes':
                this.loadReportes(container);
                break;
            default:
                this.loadDashboard(container);
        }
    },

    loadDashboard(container) {
        container.innerHTML = `
            <div class="grid">
                <div class="stats-card">
                    <h3>Total de Lavadoras</h3>
                    <div class="value" id="totalLavadoras">0</div>
                </div>
                <div class="stats-card success">
                    <h3>Ganancias Totales</h3>
                    <div class="value" id="gananciasTotales">$0</div>
                </div>
                <div class="stats-card warning">
                    <h3>Por Cobrar</h3>
                    <div class="value" id="porCobrar">$0</div>
                </div>
                <div class="stats-card danger">
                    <h3>Solicitudes Pendientes</h3>
                    <div class="value" id="solicitudesPendientes">0</div>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <h2>Resumen Rápido</h2>
                </div>
                <div class="card-body">
                    <p>Bienvenido al panel de administración. Use el menú lateral para navegar.</p>
                </div>
            </div>
        `;
        this.loadDashboardData();
    },

    async loadDashboardData() {
        try {
            const data = await GoogleSheets.getDashboardData();
            if (data) {
                document.getElementById('totalLavadoras').textContent = data.totalLavadoras || 0;
                document.getElementById('gananciasTotales').textContent = `$${(data.gananciasTotales || 0).toLocaleString()}`;
                document.getElementById('porCobrar').textContent = `$${(data.porCobrar || 0).toLocaleString()}`;
                document.getElementById('solicitudesPendientes').textContent = data.solicitudesPendientes || 0;
            }
        } catch (error) {
            console.error('Error loading dashboard data:', error);
        }
    },

    loadInventario(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
                    <h2>Inventario de Lavadoras</h2>
                    <button class="btn btn-primary" onclick="Admin.showAddLavadoraModal()">Agregar Lavadora</button>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table id="inventarioTable">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre/Modelo</th>
                                    <th>Estado</th>
                                    <th>Última Mantención</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="inventarioTableBody">
                                <tr><td colspan="5" class="loading">Cargando...</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="mobile-cards" id="inventarioMobileCards"></div>
                </div>
            </div>
        `;
        this.loadInventarioData();
    },

    async loadInventarioData() {
        try {
            const lavadoras = await GoogleSheets.getLavadoras();
            const tbody = document.getElementById('inventarioTableBody');
            const mobileCards = document.getElementById('inventarioMobileCards');
            
            if (lavadoras && lavadoras.length > 0) {
                // Desktop table
                tbody.innerHTML = lavadoras.map(lav => `
                    <tr>
                        <td>${lav.id || ''}</td>
                        <td>${lav.nombre || ''}</td>
                        <td><span class="badge badge-${lav.estado === 'disponible' ? 'success' : 'warning'}">${lav.estado || ''}</span></td>
                        <td>${lav.ultimaMantencion || 'N/A'}</td>
                        <td>
                            <button class="btn btn-secondary" onclick="Admin.editLavadora('${lav.id}')">Editar</button>
                        </td>
                    </tr>
                `).join('');
                
                // Mobile cards
                mobileCards.innerHTML = lavadoras.map(lav => `
                    <div class="mobile-card">
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">ID</span>
                            <span class="mobile-card-value">${lav.id || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Nombre/Modelo</span>
                            <span class="mobile-card-value">${lav.nombre || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Estado</span>
                            <span class="mobile-card-value"><span class="badge badge-${lav.estado === 'disponible' ? 'success' : 'warning'}">${lav.estado || ''}</span></span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Última Mantención</span>
                            <span class="mobile-card-value">${lav.ultimaMantencion || 'N/A'}</span>
                        </div>
                        <div class="mobile-card-actions">
                            <button class="btn btn-secondary" onclick="Admin.editLavadora('${lav.id}')">Editar</button>
                        </div>
                    </div>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="5">No hay lavadoras registradas</td></tr>';
                mobileCards.innerHTML = '<p style="text-align: center; padding: 20px; color: var(--text-secondary);">No hay lavadoras registradas</p>';
            }
        } catch (error) {
            console.error('Error loading inventario:', error);
            document.getElementById('inventarioTableBody').innerHTML = '<tr><td colspan="5">Error al cargar datos</td></tr>';
            if (document.getElementById('inventarioMobileCards')) {
                document.getElementById('inventarioMobileCards').innerHTML = '<p style="text-align: center; padding: 20px; color: var(--danger-color);">Error al cargar datos</p>';
            }
        }
    },

    showAddLavadoraModal() {
        // Modal implementation would go here
        alert('Funcionalidad de agregar lavadora - Se integrará con Google Sheets');
    },

    editLavadora(id) {
        alert(`Editar lavadora ${id} - Se integrará con Google Sheets`);
    },

    loadTarifas(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
                    <h2>Gestión de Tarifas</h2>
                    <button class="btn btn-primary" onclick="Admin.showAddTarifaModal()">Agregar Tarifa</button>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table id="tarifasTable">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Tipo</th>
                                    <th>Precio</th>
                                    <th>Duración</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="tarifasTableBody">
                                <tr><td colspan="6" class="loading">Cargando...</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        this.loadTarifasData();
    },

    async loadTarifasData() {
        try {
            const tarifas = await GoogleSheets.getTarifas();
            const tbody = document.getElementById('tarifasTableBody');
            const mobileCards = document.getElementById('tarifasMobileCards');
            
            if (tarifas && tarifas.length > 0) {
                // Desktop table
                tbody.innerHTML = tarifas.map(tar => `
                    <tr>
                        <td>${tar.id || ''}</td>
                        <td>${tar.tipo || ''}</td>
                        <td>$${tar.precio || 0}</td>
                        <td>${tar.duracion || ''}</td>
                        <td><span class="badge badge-${tar.activa ? 'success' : 'danger'}">${tar.activa ? 'Activa' : 'Inactiva'}</span></td>
                        <td>
                            <button class="btn btn-secondary" onclick="Admin.editTarifa('${tar.id}')">Editar</button>
                        </td>
                    </tr>
                `).join('');
                
                // Mobile cards
                mobileCards.innerHTML = tarifas.map(tar => `
                    <div class="mobile-card">
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">ID</span>
                            <span class="mobile-card-value">${tar.id || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Tipo</span>
                            <span class="mobile-card-value">${tar.tipo || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Precio</span>
                            <span class="mobile-card-value">$${tar.precio || 0}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Duración</span>
                            <span class="mobile-card-value">${tar.duracion || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Estado</span>
                            <span class="mobile-card-value"><span class="badge badge-${tar.activa ? 'success' : 'danger'}">${tar.activa ? 'Activa' : 'Inactiva'}</span></span>
                        </div>
                        <div class="mobile-card-actions">
                            <button class="btn btn-secondary" onclick="Admin.editTarifa('${tar.id}')">Editar</button>
                        </div>
                    </div>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="6">No hay tarifas registradas</td></tr>';
                mobileCards.innerHTML = '<p style="text-align: center; padding: 20px; color: var(--text-secondary);">No hay tarifas registradas</p>';
            }
        } catch (error) {
            console.error('Error loading tarifas:', error);
            document.getElementById('tarifasTableBody').innerHTML = '<tr><td colspan="6">Error al cargar datos</td></tr>';
            if (document.getElementById('tarifasMobileCards')) {
                document.getElementById('tarifasMobileCards').innerHTML = '<p style="text-align: center; padding: 20px; color: var(--danger-color);">Error al cargar datos</p>';
            }
        }
    },

    showAddTarifaModal() {
        alert('Funcionalidad de agregar tarifa - Se integrará con Google Sheets');
    },

    editTarifa(id) {
        alert(`Editar tarifa ${id} - Se integrará con Google Sheets`);
    },

    loadUsuarios(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
                    <h2>Gestión de Usuarios</h2>
                    <button class="btn btn-primary" onclick="Admin.showAddUsuarioModal()">Agregar Usuario</button>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table id="usuariosTable">
                            <thead>
                                <tr>
                                    <th>Usuario</th>
                                    <th>Rol</th>
                                    <th>Email</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="usuariosTableBody">
                                <tr><td colspan="5" class="loading">Cargando...</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="mobile-cards" id="usuariosMobileCards"></div>
                </div>
            </div>
        `;
        this.loadUsuariosData();
    },

    async loadUsuariosData() {
        try {
            const usuarios = await GoogleSheets.getUsuarios();
            const tbody = document.getElementById('usuariosTableBody');
            const mobileCards = document.getElementById('usuariosMobileCards');
            
            if (usuarios && usuarios.length > 0) {
                // Desktop table
                tbody.innerHTML = usuarios.map(usr => `
                    <tr>
                        <td>${usr.usuario || ''}</td>
                        <td><span class="badge badge-info">${usr.rol || ''}</span></td>
                        <td>${usr.email || ''}</td>
                        <td><span class="badge badge-${usr.activo ? 'success' : 'danger'}">${usr.activo ? 'Activo' : 'Inactivo'}</span></td>
                        <td>
                            <button class="btn btn-secondary" onclick="Admin.editUsuario('${usr.usuario}')">Editar</button>
                        </td>
                    </tr>
                `).join('');
                
                // Mobile cards
                mobileCards.innerHTML = usuarios.map(usr => `
                    <div class="mobile-card">
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Usuario</span>
                            <span class="mobile-card-value">${usr.usuario || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Rol</span>
                            <span class="mobile-card-value"><span class="badge badge-info">${usr.rol || ''}</span></span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Email</span>
                            <span class="mobile-card-value">${usr.email || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Estado</span>
                            <span class="mobile-card-value"><span class="badge badge-${usr.activo ? 'success' : 'danger'}">${usr.activo ? 'Activo' : 'Inactivo'}</span></span>
                        </div>
                        <div class="mobile-card-actions">
                            <button class="btn btn-secondary" onclick="Admin.editUsuario('${usr.usuario}')">Editar</button>
                        </div>
                    </div>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="5">No hay usuarios registrados</td></tr>';
                mobileCards.innerHTML = '<p style="text-align: center; padding: 20px; color: var(--text-secondary);">No hay usuarios registrados</p>';
            }
        } catch (error) {
            console.error('Error loading usuarios:', error);
            document.getElementById('usuariosTableBody').innerHTML = '<tr><td colspan="5">Error al cargar datos</td></tr>';
            if (document.getElementById('usuariosMobileCards')) {
                document.getElementById('usuariosMobileCards').innerHTML = '<p style="text-align: center; padding: 20px; color: var(--danger-color);">Error al cargar datos</p>';
            }
        }
    },

    showAddUsuarioModal() {
        alert('Funcionalidad de agregar usuario - Se integrará con Google Sheets');
    },

    editUsuario(username) {
        alert(`Editar usuario ${username} - Se integrará con Google Sheets`);
    },

    loadSolicitudes(container) {
        container.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2>Solicitudes de Alquiler</h2>
                </div>
                <div class="card-body">
                    <div class="form-group">
                        <label>Filtrar por fecha:</label>
                        <input type="date" id="filtroFecha" onchange="Admin.filterSolicitudes()">
                    </div>
                    <div class="table-container">
                        <table id="solicitudesTable">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Cliente</th>
                                    <th>Lavadora</th>
                                    <th>Fecha/Hora Entrega</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="solicitudesTableBody">
                                <tr><td colspan="6" class="loading">Cargando...</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="mobile-cards" id="solicitudesMobileCards"></div>
                </div>
            </div>
        `;
        this.loadSolicitudesData();
    },

    async loadSolicitudesData() {
        try {
            const solicitudes = await GoogleSheets.getSolicitudes();
            const tbody = document.getElementById('solicitudesTableBody');
            const mobileCards = document.getElementById('solicitudesMobileCards');
            
            if (solicitudes && solicitudes.length > 0) {
                // Sort by delivery time
                const sorted = solicitudes.sort((a, b) => new Date(a.fechaHoraEntrega) - new Date(b.fechaHoraEntrega));
                
                // Desktop table
                tbody.innerHTML = sorted.map(sol => `
                    <tr>
                        <td>${sol.id || ''}</td>
                        <td>${sol.cliente || ''}</td>
                        <td>${sol.lavadora || ''}</td>
                        <td>${sol.fechaHoraEntrega || ''}</td>
                        <td><span class="badge badge-${this.getEstadoBadgeClass(sol.estado)}">${sol.estado || ''}</span></td>
                        <td>
                            <button class="btn btn-secondary" onclick="Admin.viewSolicitud('${sol.id}')">Ver</button>
                        </td>
                    </tr>
                `).join('');
                
                // Mobile cards
                mobileCards.innerHTML = sorted.map(sol => `
                    <div class="mobile-card">
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">ID</span>
                            <span class="mobile-card-value">${sol.id || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Cliente</span>
                            <span class="mobile-card-value">${sol.cliente || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Lavadora</span>
                            <span class="mobile-card-value">${sol.lavadora || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Fecha/Hora Entrega</span>
                            <span class="mobile-card-value">${sol.fechaHoraEntrega || ''}</span>
                        </div>
                        <div class="mobile-card-row">
                            <span class="mobile-card-label">Estado</span>
                            <span class="mobile-card-value"><span class="badge badge-${this.getEstadoBadgeClass(sol.estado)}">${sol.estado || ''}</span></span>
                        </div>
                        <div class="mobile-card-actions">
                            <button class="btn btn-secondary" onclick="Admin.viewSolicitud('${sol.id}')">Ver</button>
                        </div>
                    </div>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="6">No hay solicitudes registradas</td></tr>';
                mobileCards.innerHTML = '<p style="text-align: center; padding: 20px; color: var(--text-secondary);">No hay solicitudes registradas</p>';
            }
        } catch (error) {
            console.error('Error loading solicitudes:', error);
            document.getElementById('solicitudesTableBody').innerHTML = '<tr><td colspan="6">Error al cargar datos</td></tr>';
            if (document.getElementById('solicitudesMobileCards')) {
                document.getElementById('solicitudesMobileCards').innerHTML = '<p style="text-align: center; padding: 20px; color: var(--danger-color);">Error al cargar datos</p>';
            }
        }
    },

    getEstadoBadgeClass(estado) {
        const estados = {
            'pendiente': 'warning',
            'confirmada': 'info',
            'en proceso': 'info',
            'completada': 'success',
            'cancelada': 'danger'
        };
        return estados[estado?.toLowerCase()] || 'info';
    },

    filterSolicitudes() {
        // Filter implementation
        this.loadSolicitudesData();
    },

    viewSolicitud(id) {
        alert(`Ver solicitud ${id} - Se integrará con Google Sheets`);
    },

    loadReportes(container) {
        container.innerHTML = `
            <div class="grid">
                <div class="stats-card">
                    <h3>Ganancias Totales</h3>
                    <div class="value" id="reportGanancias">$0</div>
                </div>
                <div class="stats-card warning">
                    <h3>Valores por Cobrar</h3>
                    <div class="value" id="reportPorCobrar">$0</div>
                </div>
                <div class="stats-card success">
                    <h3>Saldos Nequi</h3>
                    <div class="value" id="reportNequi">$0</div>
                </div>
                <div class="stats-card">
                    <h3>Saldos Efectivo</h3>
                    <div class="value" id="reportEfectivo">$0</div>
                </div>
                <div class="stats-card danger">
                    <h3>Gastos</h3>
                    <div class="value" id="reportGastos">$0</div>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <h2>Detalle Financiero</h2>
                </div>
                <div class="card-body">
                    <div class="form-group">
                        <label>Periodo:</label>
                        <select id="periodoReporte" onchange="Admin.loadReportesData()">
                            <option value="hoy">Hoy</option>
                            <option value="semana">Esta Semana</option>
                            <option value="mes" selected>Este Mes</option>
                            <option value="año">Este Año</option>
                        </select>
                    </div>
                    <div id="reporteDetalle">
                        <p>Cargando datos financieros...</p>
                    </div>
                </div>
            </div>
        `;
        this.loadReportesData();
    },

    async loadReportesData() {
        try {
            const periodo = document.getElementById('periodoReporte')?.value || 'mes';
            const reportes = await GoogleSheets.getReportesFinancieros(periodo);
            
            if (reportes) {
                document.getElementById('reportGanancias').textContent = `$${(reportes.gananciasTotales || 0).toLocaleString()}`;
                document.getElementById('reportPorCobrar').textContent = `$${(reportes.porCobrar || 0).toLocaleString()}`;
                document.getElementById('reportNequi').textContent = `$${(reportes.saldosNequi || 0).toLocaleString()}`;
                document.getElementById('reportEfectivo').textContent = `$${(reportes.saldosEfectivo || 0).toLocaleString()}`;
                document.getElementById('reportGastos').textContent = `$${(reportes.gastos || 0).toLocaleString()}`;
                
                document.getElementById('reporteDetalle').innerHTML = `
                    <p><strong>Período:</strong> ${periodo}</p>
                    <p><strong>Balance Neto:</strong> $${((reportes.gananciasTotales || 0) - (reportes.gastos || 0)).toLocaleString()}</p>
                `;
            }
        } catch (error) {
            console.error('Error loading reportes:', error);
        }
    }
};
