import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-breadcrumb',
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.css'
})
export class BreadcrumbComponent {

  // componente breadcrumb
  public breadcrumbs: { 
    label: string; 
    url: string; 
    icon?: string } [] = [];

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.generateBreadcrumbs();
      }
    });
  }

  private generateBreadcrumbs() {
    const cleanUrl = this.router.url.split('?')[0];
    const segments = cleanUrl.split('/').filter(segment => segment);
    let url = '';
    
    this.breadcrumbs = [
      { 
        label: 'INICIO', 
        url: '/', icon: 'bi-house' 
      }, 
      ...segments.map(segment => {
        url += '/' + segment;
        return { 
          label: this.formatLabel(segment), 
          url };
      })
    ];
  }

  private formatLabel(label: string): string {
    return label.replace(/-/g, ' ').toUpperCase();
  }

}
