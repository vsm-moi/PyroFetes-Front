import { Component } from '@angular/core';
import {UserInfo} from "../../interfaces/user.interface";
import {NzButtonComponent} from "ng-zorro-antd/button";

@Component({
  selector: 'app-profil',
    imports: [
        NzButtonComponent
    ],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class Profil {
    data: UserInfo =
    {
        name: 'Mathys Sanchez Vendé',
        email: 'mathys.sanchez@vende.fr',
        fonction: 'admin',
    };

    getInitial(name: string): string {
        if (!name || name.trim() === '') return '?';
        return name[0].toUpperCase();
    }
}
