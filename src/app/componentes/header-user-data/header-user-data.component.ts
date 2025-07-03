import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../login/componentes/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header-user-data',
  imports: [],
  templateUrl: './header-user-data.component.html',
  styleUrl: './header-user-data.component.css'
})
export class HeaderUserDataComponent implements OnInit {

  readonly userService = inject(UserService);
  readonly router = inject(Router);
  public curp: string | null = null;
  public idUsuario: number | null = null;

  ngOnInit(): void {
    this.curp = this.userService.curp;
    this.idUsuario = this.userService.idUsuario;
  }

  public doCloseSesion() {
    this.userService.clear();
    this.router.navigateByUrl('/login');
  }

}
