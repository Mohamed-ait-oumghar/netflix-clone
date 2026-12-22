import { CanActivateFn, Router } from '@angular/router';
import { inject} from '@angular/core';
import { LoginService } from '../services/login.service';


export const authGuard: CanActivateFn = (route, state) => {
  
  const loginService = inject(LoginService);
  const router = inject(Router);

  //If user is not logged in, redirect to login page
  if(!loginService.isLoggedIn()){
    return router.createUrlTree(['/login']); 
  }else{
    return true;
  }
  

};
