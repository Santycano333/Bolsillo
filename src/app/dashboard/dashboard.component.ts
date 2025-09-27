import { Component, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  activeTab: string = 'ingresos';
  private timeout: any;
  showInactivityMessage: boolean = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.startInactivityTimer();
  }

  @HostListener('document:mousemove')
  @HostListener('document:keydown')
  @HostListener('document:click')
  @HostListener('document:scroll')
  @HostListener('document:input')
  resetTimer() {
    this.startInactivityTimer();
  }

  private startInactivityTimer() {
    if (this.timeout) {
      clearTimeout(this.timeout);
    }

    this.timeout = setTimeout(() => {
      this.logout(true);
    }, 180000);
  }

  logout(byInactivity: boolean = false) {
    localStorage.removeItem('authToken');

  if (byInactivity) {
    localStorage.setItem('logoutReason', 'inactivity');
    }

    this.router.navigate(['/login']);
  }


  closeMessage() {
    this.showInactivityMessage = false;
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }
}
