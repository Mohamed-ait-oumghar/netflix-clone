import { Component, inject } from '@angular/core';
import { BG_IMG_URL } from '../../constants/config';
import { NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../component/header/header.component';
import { ToastrService } from 'ngx-toastr';
import { FooterComponent } from '../../component/footer/footer.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [NgStyle, FormsModule, HeaderComponent, FooterComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  bgUrl = BG_IMG_URL;
  email!: string;
  password!: string;

  private toastr = inject(ToastrService);
  loginService = inject(LoginService);
  router = inject(Router);

  //If user is already logged in, redirect to browse page
  ngOnInit() {
    if (this.loginService.isLoggedIn()) {
      this.router.navigateByUrl('/browse');
    }
  }

  onSubmit() {
    //Validation email and password
    if (!this.email || !this.password) {
      this.toastr.error('Please fill in all fields');
      return;
    }
    //IF email and password are valid, call the login service
    this.loginService.login(this.email, this.password);
    //Now we are logged in and we have a token stored in local storage, we can redirect the user to the home page or any other page
    this.router.navigateByUrl('/browse');
    this.toastr.success('Login successful');
  }
}
