import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ClinicLocator } from './pages/clinic-locator/clinic-locator';
import { SymptomChecker } from './pages/symptom-checker/symptom-checker';
import { Appointment } from './pages/appointment/appointment';
import { WeatherTips } from './pages/weather-tips/weather-tips';
import { Admin } from './pages/admin/admin';
import { Login } from './pages/login/login';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'clinics', component: ClinicLocator },
  { path: 'symptoms', component: SymptomChecker },
  { path: 'appointment', component: Appointment },
  { path: 'weather', component: WeatherTips },
  { path: 'login', component: Login },
  { path: 'admin', component: Admin, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];