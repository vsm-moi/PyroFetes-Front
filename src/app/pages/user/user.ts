import { Component } from '@angular/core';
import {UserTable} from "../../components/user-table/user-table";
import {ModalButton} from "../../components/modal-button/modal-button";
import {ProfilForm} from "../../components/profil-form/profil-form";

@Component({
  selector: 'app-user',
    imports: [
        UserTable,
        ModalButton,
        ProfilForm
    ],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

}
