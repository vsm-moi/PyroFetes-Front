import {Component, inject, viewChild} from '@angular/core';
import {UserTable} from "../../components/user-table/user-table";
import {ModalButton} from "../../components/modal-button/modal-button";
import {ProfilForm} from "../../components/profil-form/profil-form";
import {UsersService} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";

@Component({
    selector: 'app-user',
    imports: [
        UserTable,
        ModalButton,
        ProfilForm,
    ],
    templateUrl: './user.html',
    styleUrl: './user.css',
})
export class User {
    modal = viewChild.required<ModalButton>('modalButton');
    createUser = viewChild.required<ProfilForm>('profilForm');
    usersTable = viewChild.required<UserTable>('userTable');

    private usersService = inject(UsersService);
    private notificationService = inject(NzNotificationService)

    async onModalOk() {
        await this.addUser()
        this.createUser().profilForm.reset();
        this.onModalCancel();
        await this.usersTable().fetchUsers()
    }

    onModalCancel() {
        this.modal().isVisible = false;
    }

    async addUser() {
        if (this.createUser().profilForm.invalid) {
            this.notificationService.error('Erreur', 'Formulaire invalide')
        }
        try {
            const users = this.createUser().profilForm.getRawValue();
            await firstValueFrom(this.usersService.createUserEndpoint(users))

            this.notificationService.success('Success', 'Utilisateur crée')
        } catch {
            this.notificationService.error('Erreur', 'Email ou mot de passe invalide')
        }
    }
}

