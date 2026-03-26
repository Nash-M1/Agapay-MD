import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ClinicService, Clinic } from '../../services/clinic';

@Component({
  selector: 'app-admin',
  imports: [CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin implements OnInit {
  clinics: Clinic[] = [];
  activeTab = 'clinics';

  announcements = [
    { id: 1, title: 'Free Vaccination Drive', date: '2025-03-28', status: 'Active' },
    { id: 2, title: 'Dengue Prevention Campaign', date: '2025-03-20', status: 'Active' },
    { id: 3, title: 'Senior Citizen Health Check', date: '2025-03-15', status: 'Completed' }
  ];

  appointments = [
    { id: 1, name: 'Maria Santos', clinic: 'Angeles City Health Center', service: 'General Checkup', date: '2025-03-28', status: 'Pending' },
    { id: 2, name: 'Jose Reyes', clinic: 'Balibago Health Station', service: 'Vaccination', date: '2025-03-27', status: 'Confirmed' },
    { id: 3, name: 'Ana Cruz', clinic: 'Mabalacat City RHU', service: 'Prenatal Care', date: '2025-03-29', status: 'Pending' }
  ];

  constructor(private router: Router, private clinicService: ClinicService) {}

  ngOnInit() {
    this.clinicService.getClinics().subscribe(data => {
      this.clinics = data;
    });
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }

  logout() {
    localStorage.removeItem('agapay_admin');
    this.router.navigate(['/login']);
  }
}