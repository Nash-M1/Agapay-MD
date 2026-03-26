import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  features = [
    {
      icon: '🏥',
      title: 'Clinic Locator',
      description: 'Find nearby barangay health centers and RHUs in Pampanga.',
      link: '/clinics'
    },
    {
      icon: '🩺',
      title: 'Symptom Checker',
      description: 'Answer a few questions and get a health recommendation.',
      link: '/symptoms'
    },
    {
      icon: '📅',
      title: 'Book Appointment',
      description: 'Schedule a visit with your local barangay health worker.',
      link: '/appointment'
    },
    {
      icon: '🌤️',
      title: 'Weather Health Tips',
      description: 'Get real-time health tips based on current local weather.',
      link: '/weather'
    }
  ];
}