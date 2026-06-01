import {Component, inject, OnInit, signal} from '@angular/core';
import {ModalNav} from "../modal-nav/modal-nav";
import {NzContentComponent, NzHeaderComponent, NzLayoutComponent} from "ng-zorro-antd/layout";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {NzMenuDirective, NzMenuItemComponent, NzSubMenuComponent} from "ng-zorro-antd/menu";
import {Profil} from "../profil/profil";
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from "@angular/router";
import {SettingForm} from "../setting-form/setting-form";
import {AuthService} from "../../services/auth.service";

@Component({
    selector: 'app-layout',
    imports: [
        ModalNav,
        NzContentComponent,
        NzHeaderComponent,
        NzIconDirective,
        NzLayoutComponent,
        NzMenuDirective,
        NzMenuItemComponent,
        NzSubMenuComponent,
        Profil,
        RouterLink,
        RouterLinkActive,
        RouterOutlet,
        SettingForm
    ],
    templateUrl: './layout.html',
    styleUrl: './layout.css',
})
export class Layout implements OnInit {
    private authService = inject(AuthService);
    private router = inject(Router);

    admin = signal<boolean>(false);

    ngOnInit() {
        this.admin.set(this.authService.isAdmin());
    }

    async disconnect() {
        this.authService.logout();
        await this.router.navigate(['/login']);
    }
}
