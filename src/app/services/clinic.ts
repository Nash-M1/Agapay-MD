import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Clinic {
  id: number;
  name: string;
  barangay: string;
  city: string;
  type: string;
  hours: string;
  phone: string;
  services: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ClinicService {
  private jsonUrl = 'assets/clinics.json';

  constructor(private http: HttpClient) {}

  getClinics(): Observable<Clinic[]> {
    return this.http.get<Clinic[]>(this.jsonUrl);
  }
}