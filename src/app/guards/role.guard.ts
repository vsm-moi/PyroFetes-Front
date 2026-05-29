import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService} from "../services/auth.service";

export const roleGuard = (route: ActivatedRouteSnapshot) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const requiredRoles: string[] = route.data['roles'];

    return auth.hasRole(requiredRoles) ? true : router.parseUrl('/dashboard');
};