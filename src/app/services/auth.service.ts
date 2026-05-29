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

    decodeToken(): { sub?: string; role?: string; exp?: number } | null {
        const token = this.getToken();
        if (!token) return null;

        try {
            const payload = token.split('.')[1];
            return JSON.parse(atob(payload));
        } catch {
            return null;
        }
    }

    isLoggedIn(): boolean {
        const token = this.getToken();
        if (!token) return false;

        const decoded = this.decodeToken();
        if (!decoded?.exp) return true;

        return decoded.exp * 1000 > Date.now();
    }

    getRole(): string | null {
        return this.decodeToken()?.role ?? null;
    }

    hasRole(requiredRoles: string[]): boolean {
        const role = this.getRole();
        if (!role) return false;
        return requiredRoles.includes(role);
    }

}
