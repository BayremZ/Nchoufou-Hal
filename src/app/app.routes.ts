import { Routes } from '@angular/router';
import { BrowseReports } from './pages/browse-reports/browse-reports';
import { ReportDetails } from './pages/report-details/report-details';
import { Homepage } from './homepage/homepage';

export const routes: Routes = [
  { path: '', component: Homepage },
  { path: 'browse-reports', component: BrowseReports },
  { path: 'report-details', component: ReportDetails }
];