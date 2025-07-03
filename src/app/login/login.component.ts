import { AfterViewInit, Component, ElementRef } from '@angular/core';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements AfterViewInit {

  public cl: string;
  public sk: string;
  public txtC: string;
  private srcDneetToolForm: string;

  constructor(private elementRef: ElementRef) {
    this.cl = environment.dneetToolID;
    this.sk = environment.dneetToolKey;
    this.srcDneetToolForm = environment.dneetToolUrl + "assets/plugin/DnetToolForm.js";
    this.txtC = `Ingresa con tu contraseña única`;
  }

  public ngAfterViewInit(): void {
     if (!document.getElementById('DnetScript')) {
      const s = document.createElement('script');
      s.type = 'text/javascript';
      s.src = this.srcDneetToolForm;
      s.id = 'DnetScript'; 
      this.elementRef.nativeElement.appendChild(s);
    } 
  }
}