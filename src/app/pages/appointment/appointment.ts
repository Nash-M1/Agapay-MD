import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-appointment',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './appointment.html',
  styleUrl: './appointment.css'
})
export class Appointment implements OnInit {
  appointmentForm!: FormGroup;
  submitted = false;
  confirmed = false;

  clinics = [
    'Angeles City Health Center',
    'Barangay Sto. Rosario RHU',
    'Balibago Health Station',
    'Mabalacat City RHU',
    'San Fernando Health Center',
    'Brgy. Cutcut Health Post'
  ];

  services = [
    'General Checkup',
    'Vaccination',
    'Prenatal Care',
    'Family Planning',
    'TB DOTS',
    'Dental',
    'Blood Pressure Check'
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.appointmentForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      age: ['', [Validators.required, Validators.min(1), Validators.max(120)]],
      contact: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
      clinic: ['', Validators.required],
      service: ['', Validators.required],
      date: ['', Validators.required],
      notes: ['']
    });
  }

  get f() {
    return this.appointmentForm.controls;
  }

  getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  onSubmit() {
    this.submitted = true;
    if (this.appointmentForm.valid) {
      this.confirmed = true;
    }
  }

  bookAnother() {
    this.submitted = false;
    this.confirmed = false;
    this.appointmentForm.reset();
  }
}