import { Service, signal } from '@angular/core';

@Service()
export class Auth {

    isAuthenticated = signal<boolean>(false);

    login(username: string, password: string): boolean{

        if(username === 'admin' && password === '1234'){
            this.isAuthenticated.set(true);
            return true;
        } else{
            this.isAuthenticated.set(false);
            return false;
        }
    }
}
