import { Component, OnInit, inject, signal } from '@angular/core';
import { ReportService } from '../../../core/services/report-service';

interface Report {
  id: number;
  user_id: number;
  assigned_to?: number | null;    
  title: string;
  description: string;
  category: 'road' | 'electricity' | 'water' | 'sanitation' | 'parks' | 'other';
  priority_level: 'low' | 'medium' | 'high';
  city: string;
  neighbourhood?: string | null;
  address: string;
  status: 'draft' | 'pending' | 'in_progress' | 'resolved' | 'rejected';
  priority_score: number;
  created_at: string; // ISO string from API
  updated_at: string; // ISO string from API
}

@Component({
  selector: 'app-browse',
  imports: [],
  templateUrl: './browse.html',
  styleUrl: './browse.css',
  standalone: true
})
export class Browse implements OnInit {
  private reportService = inject(ReportService);
  reports = signal<Report[]>([]);

  ngOnInit() {
    this.reportService.getReports().subscribe(data => {
      this.reports.set(data as Report[]);
    });
  }
}