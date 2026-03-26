import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService, WeatherData } from '../../services/weather';

interface HealthTip {
  icon: string;
  tip: string;
}

@Component({
  selector: 'app-weather-tips',
  imports: [CommonModule],
  templateUrl: './weather-tips.html',
  styleUrl: './weather-tips.css'
})
export class WeatherTips implements OnInit {
  weather: WeatherData | null = null;
  tips: HealthTip[] = [];
  loading = true;
  error = false;

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.weatherService.getWeather().subscribe({
      next: (data) => {
        this.weather = data;
        this.tips = this.generateTips(data);
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  generateTips(data: WeatherData): HealthTip[] {
    const tips: HealthTip[] = [];
    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const condition = data.weather[0].main.toLowerCase();

    if (temp >= 35) {
      tips.push({ icon: '🥵', tip: 'Extreme heat alert! Stay indoors between 10AM–4PM and drink at least 8 glasses of water.' });
      tips.push({ icon: '🧴', tip: 'Apply sunscreen SPF 30+ if going outside. Heat stroke risk is high.' });
    } else if (temp >= 30) {
      tips.push({ icon: '☀️', tip: 'Hot weather today. Stay hydrated and wear light, breathable clothing.' });
      tips.push({ icon: '💧', tip: 'Drink water regularly even if you do not feel thirsty.' });
    } else if (temp < 22) {
      tips.push({ icon: '🧥', tip: 'Cool temperature today. Wear warm clothing especially for children and elderly.' });
      tips.push({ icon: '🤧', tip: 'Cold weather increases flu risk. Wash hands frequently.' });
    }

    if (humidity >= 80) {
      tips.push({ icon: '🦟', tip: 'High humidity increases dengue risk. Remove stagnant water around your home.' });
      tips.push({ icon: '😮‍💨', tip: 'High humidity can worsen asthma. Keep inhalers nearby.' });
    }

    if (condition.includes('rain') || condition.includes('drizzle')) {
      tips.push({ icon: '🌧️', tip: 'Rainy weather — dengue and leptospirosis risk is elevated. Avoid flood waters.' });
      tips.push({ icon: '👟', tip: 'Wear proper footwear in flooded areas. Leptospirosis spreads through contaminated water.' });
    }

    if (condition.includes('thunderstorm')) {
      tips.push({ icon: '⛈️', tip: 'Thunderstorm warning! Stay indoors and away from windows.' });
    }

    if (condition.includes('clear')) {
      tips.push({ icon: '😊', tip: 'Clear skies! Great day for a morning walk or outdoor exercise.' });
    }

    if (tips.length === 0) {
      tips.push({ icon: '✅', tip: 'Weather is moderate today. A great day to visit your nearest health center.' });
    }

    return tips;
  }

  getWeatherEmoji(main: string): string {
    const map: { [key: string]: string } = {
      'Clear': '☀️',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Drizzle': '🌦️',
      'Thunderstorm': '⛈️',
      'Mist': '🌫️',
      'Fog': '🌫️',
      'Haze': '🌫️'
    };
    return map[main] || '🌤️';
  }
}