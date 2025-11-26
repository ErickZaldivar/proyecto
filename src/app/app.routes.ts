import { Routes } from '@angular/router';

export const routes: Routes = [
  // ========== RUTAS DE USUARIO NORMAL ==========
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home').then(m => m.Home)
  },
  {
    path: 'negocios-afiliados',
    loadComponent: () => import('./components/negocios-afiliados/negocios-afiliados').then(m => m.NegociosAfiliados)
  },
  {
    path: 'medicamentos-disponibles',
    loadComponent: () => import('./components/medicamentos-disponibles/medicamentos-disponibles').then(m => m.MedicamentosDisponibles)
  },
  {
    path: 'negocios-incluyentes',
    loadComponent: () => import('./components/negocios-incluyentes/negocios-incluyentes').then(m => m.NegociosIncluyentes)
  },
  {
    path: 'bolsa-trabajo',
    loadComponent: () => import('./components/bolsa-trabajo/bolsa-trabajo').then(m => m.BolsaTrabajo)
  },
  {
    path: 'se-mis-ojos',
    loadComponent: () => import('./components/se-mis-ojos/se-mis-ojos').then(m => m.SeMisOjos)
  },
  {
    path: 'contactanos',
    loadComponent: () => import('./components/contactanos/contactanos').then(m => m.Contactanos)
  },
  {
    path: 'servicio-social',
    loadComponent: () => import('./components/servicio-social/servicio-social').then(m => m.ServicioSocial)
  },
  {
    path: 'descarga-libro',
    loadComponent: () => import('./components/descarga-libro/descarga-libro').then(m => m.DescargaLibro)
  },
  {
    path: 'registro-se-mis-ojos',
    loadComponent: () => import('./components/registro-se-mis-ojos/registro-se-mis-ojos').then(m => m.RegistroSeMisOjos)
  },
  {
    path: 'mensaje-exito',
    loadComponent: () => import('./components/mensaje-exito/mensaje-exito').then(m => m.MensajeExito)
  },

  // ========== RUTAS DE ADMINISTRADOR ==========
  {
    path: 'admin',
    children: [
      {
        path: '',
        redirectTo: 'home-admin',
        pathMatch: 'full'
      },
      {
        path: 'home-admin',
        loadComponent: () => import('./components/admin/home-admin/home-admin').then(m => m.HomeAdmin)
      },

      //RUTAS PARA SECCION DE MEDICAMENTOS
      {
        path: 'medicamentos-admin',
        loadComponent: () => import('./components/admin/medicamentos-admin/medicamentos-admin').then(m => m.MedicamentosAdmin)
      },
      {
        path: 'agregar-medicamentos-admin',
        loadComponent: () => import('./components/admin/agregar-medicamentos-admin/agregar-medicamentos-admin').then(m => m.AgregarMedicamentosAdmin)
      },
      {
        path: 'editar-medicamentos-admin/:id',  // ← MUY IMPORTANTE el /:id
        loadComponent: () => import('./components/admin/editar-medicamentos-admin/editar-medicamentos-admin')
          .then(m => m.EditarMedicamentosAdmin)
      },

      // RUTAS PARA LA SECCION BOLSA DE TRABAJO
      {
        path: 'bolsa-trabajo-admin',
        loadComponent: () => import('./components/admin/bolsa-trabajo-admin/bolsa-trabajo-admin').then(m => m.BolsaTrabajoAdmin)
      },
      {
        path: 'agregar-bolsa-trabajo-admin',
        loadComponent: () => import('./components/admin/agregar-bolsa-trabajo-admin/agregar-bolsa-trabajo-admin').then(m => m.AgregarBolsaTrabajoAdmin)
      },
      {
        path: 'editar-bolsa-trabajo-admin/:id',  // ← MUY IMPORTANTE el /:id
        loadComponent: () => import('./components/admin/editar-bolsa-trabajo-admin/editar-bolsa-trabajo-admin')
          .then(m => m.EditarBolsaTrabajoAdmin)
      },

      //RUTAS PARA LA SECCION DE CONVENIOS
      {
        path: 'convenios-admin',
        loadComponent: () => import('./components/admin/convenios-admin/convenios-admin').then(m => m.ConveniosAdmin)
      },
      {
        path: 'agregar-convenios-admin',
        loadComponent: () => import('./components/admin/agregar-convenios-admin/agregar-convenios-admin').then(m => m.AgregarConveniosAdmin)
      },
      {
        path: 'editar-convenios-admin/:id',  // ← MUY IMPORTANTE el /:id
        loadComponent: () => import('./components/admin/editar-convenios-admin/editar-convenios-admin')
          .then(m => m.EditarConveniosAdmin)
      },

      //RUTAS PARA VOLUNTUARIOS ADMIN
      {
        path: 'voluntuarios-admin',
        loadComponent: () => import('./components/admin/voluntuarios-admin/voluntuarios-admin').then(m => m.VoluntuariosAdmin)
      },
      {
        path: 'voluntuario-admin/:id',  // ← MUY IMPORTANTE el /:id
        loadComponent: () => import('./components/admin/voluntuario-admin/voluntuario-admin')
          .then(m => m.VoluntuarioAdmin)
      },
    ]
  },

  // ========== RUTA 404 ==========
  {
    path: '**',
    redirectTo: 'home'
  }
];