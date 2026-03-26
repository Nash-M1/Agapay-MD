import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Question {
  id: number;
  text: string;
  options: string[];
}

interface Result {
  level: 'home' | 'bhw' | 'rhu';
  title: string;
  message: string;
  action: string;
  color: string;
  icon: string;
}

@Component({
  selector: 'app-symptom-checker',
  imports: [CommonModule, RouterLink],
  templateUrl: './symptom-checker.html',
  styleUrl: './symptom-checker.css'
})
export class SymptomChecker {
  step = 0;
  answers: string[] = [];
  result: Result | null = null;

  questions: Question[] = [
    {
      id: 1,
      text: 'How long have you been experiencing symptoms?',
      options: ['Less than 1 day', '1–3 days', 'More than 3 days']
    },
    {
      id: 2,
      text: 'Which best describes your main symptom?',
      options: ['Mild (slight discomfort)', 'Moderate (affecting daily activities)', 'Severe (very painful or hard to breathe)']
    },
    {
      id: 3,
      text: 'Do you have any of these warning signs?',
      options: ['No warning signs', 'Fever, vomiting, or rash', 'Chest pain, difficulty breathing, or loss of consciousness']
    }
  ];

  results: Result[] = [
    {
      level: 'home',
      title: 'Rest at Home',
      message: 'Your symptoms appear mild. Get plenty of rest, stay hydrated, and monitor your condition.',
      action: 'If symptoms worsen after 24 hours, visit your nearest BHW station.',
      color: '#2d9e5f',
      icon: '🏠'
    },
    {
      level: 'bhw',
      title: 'Visit Your BHW',
      message: 'Your symptoms suggest you should see a Barangay Health Worker for proper assessment.',
      action: 'Find your nearest health station and bring a valid ID.',
      color: '#e6a817',
      icon: '🩺'
    },
    {
      level: 'rhu',
      title: 'Go to the RHU Now',
      message: 'Your symptoms may require immediate medical attention at a Rural Health Unit or hospital.',
      action: 'Please proceed to the nearest RHU or emergency room immediately.',
      color: '#d63b3b',
      icon: '🚨'
    }
  ];

  get currentQuestion(): Question {
    return this.questions[this.step];
  }

  get progress(): number {
    return Math.round((this.step / this.questions.length) * 100);
  }

  answerQuestion(answer: string) {
    this.answers[this.step] = answer;
    if (this.step < this.questions.length - 1) {
      this.step++;
    } else {
      this.calculateResult();
    }
  }

  calculateResult() {
    const hasWarning = this.answers[2]?.includes('Chest pain');
    const hasFever = this.answers[2]?.includes('Fever');
    const isSevere = this.answers[1]?.includes('Severe');
    const isModerate = this.answers[1]?.includes('Moderate');
    const isLong = this.answers[0]?.includes('More than 3 days');

    if (hasWarning || isSevere) {
      this.result = this.results[2];
    } else if (hasFever || isModerate || isLong) {
      this.result = this.results[1];
    } else {
      this.result = this.results[0];
    }
  }

  restart() {
    this.step = 0;
    this.answers = [];
    this.result = null;
  }

  goBack() {
    if (this.step > 0) {
      this.step--;
      this.result = null;
    }
  }
}