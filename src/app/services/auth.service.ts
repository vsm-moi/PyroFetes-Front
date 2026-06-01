import {inject, Injectable} from '@angular/core';
import {firstValueFrom} from 'rxjs';
import {NzNotificationService} from 'ng-zorro-antd/notification';
import {UsersService} from "./api";
import  {  jwtDecode  }  from  "jwt-decode" ;

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private usersService = inject(UsersService);
    private notificationService = inject(NzNotificationService);

    private isAuthenticated: boolean = false;

    async connectUser(name: string, password: string) {
        try {
            const loginDto = {name, password};
            const res = await firstValueFrom(this.usersService.connectUserEndpoint(loginDto));
            localStorage.setItem('jwt', res.token);
            this.isAuthenticated = true;
            return this.isAuthenticated;
        } catch {
            this.notificationService.error('Erreur', 'Identifiant invalide');
            return false;
        }
    }

    getToken(): string | null {
        return localStorage.getItem('jwt');
    }

    setToken(token: string) {
        localStorage.setItem('jwt', token);
    }

    logout() {
        this.isAuthenticated = false;
        localStorage.removeItem('jwt');
    }

    userAuthenticated() {
        return this.isAuthenticated
    }

    getRole() {
        const jwtDecoded = jwtDecode(this.getToken());
        return jwtDecoded['role'];
    }

    isAdmin(){
        return this.getRole() === 'Admin';
    }
}
