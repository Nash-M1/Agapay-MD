import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClinicService, Clinic } from '../../services/clinic';

@Component({
  selector: 'app-clinic-locator',
  imports: [CommonModule, FormsModule],
  templateUrl: './clinic-locator.html',
  styleUrl: './clinic-locator.css'
})
export class ClinicLocator implements OnInit {
  clinics: Clinic[] = [];
  filtered: Clinic[] = [];
  searchText = '';
  selectedCity = '';
  selectedType = '';

  cities: string[] = [];
  types: string[] = [];

  constructor(private clinicService: ClinicService) {}

  ngOnInit() {
    this.clinicService.getClinics().subscribe(data => {
      this.clinics = data;
      this.filtered = data;
      this.cities = [...new Set(data.map(c => c.city))];
      this.types = [...new Set(data.map(c => c.type))];
    });
  }

  applyFilters() {
    this.filtered = this.clinics.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(this.searchText.toLowerCase())
        || c.barangay.toLowerCase().includes(this.searchText.toLowerCase());
      const matchCity = this.selectedCity ? c.city === this.selectedCity : true;
      const matchType = this.selectedType ? c.type === this.selectedType : true;
      return matchSearch && matchCity && matchType;
    });
  }

  clearFilters() {
    this.searchText = '';
    this.selectedCity = '';
    this.selectedType = '';
    this.filtered = this.clinics;
  }
}