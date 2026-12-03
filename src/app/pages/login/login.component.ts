import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.component.scss',
  templateUrl: './login.component.html',
})
export class Login {

  username: string = '';
  password: string = '';
  error: string = '';

  auth = inject(Auth);
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);

  login(username: string, password: string){
    if(this.auth.login(username, password)){
      this.error= '';
      const returnUrl = this.activatedRoute.snapshot.queryParamMap.get('returnUrl');
      this.router.navigateByUrl(returnUrl ?? '/books');
    } else{
      this.error = 'Usuari o contrasenya incorrectes';
    }
  }

}
