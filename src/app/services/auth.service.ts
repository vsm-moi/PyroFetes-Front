import {inject, Injectable} from '@angular/core';
import {firstValueFrom} from 'rxjs';
import {NzNotificationService} from 'ng-zorro-antd/notification';
import {UsersService} from "./api";

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private usersService = inject(UsersService);
    private notificationService = inject(NzNotificationService);

    async connectUser(name: string, password: string) {
        try {
            const loginDto = {name, password};
            const res = await firstValueFrom(this.usersService.connectUserEndpoint(loginDto));
            localStorage.setItem('jwt', res.token);
            return true;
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
        localStorage.removeItem('jwt');
    }

}
