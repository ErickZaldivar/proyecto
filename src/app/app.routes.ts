import { Routes } from '@angular/router';

export const routes: Routes = [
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
  {
    path: '**',
    redirectTo: 'home'
  }
];