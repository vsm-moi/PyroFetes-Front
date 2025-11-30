import {Component, inject, viewChild} from '@angular/core';
import {ModalButton} from "../../components/modal-button/modal-button";
import {DelivererTable} from "../../components/deliverer-table/deliverer-table";
import {DelivererForm} from "../../components/deliverer-form/deliverer-form";
import {Search} from "../../components/search/search";
import {DeliverersService} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";

@Component({
  selector: 'app-deliverer',
    imports: [
        ModalButton,
        DelivererTable,
        DelivererForm,
        Search
    ],
  templateUrl: './deliverer.html',
  styleUrl: './deliverer.css',
})
export class Deliverer {
    modal = viewChild.required<ModalButton>('modalButton');
    createDeliverer = viewChild.required<DelivererForm>('delivererForm');
    delivererTable = viewChild.required<DelivererTable>('delivererTable');
    private deliverersService = inject(DeliverersService);
    private notificationService = inject(NzNotificationService)

    async onModalOk() {
        await this.addDeliverer()
        this.createDeliverer().delivererForm.reset();
        this.modal().isVisible = false;
        await this.delivererTable().fetchDeliverers()
    }

    onModalCancel() {
        this.modal().isVisible = false;
    }

    async addDeliverer() {
        if (this.createDeliverer().delivererForm.invalid)
        {
            this.notificationService.error(
                'Erreur',
                'Erreur d\'écriture dans le formulaire'
            )
        }
        try {
            const deliverers = this.createDeliverer().delivererForm.getRawValue();
            await firstValueFrom(this.deliverersService.createDelivererEndpoint(deliverers))

            this.notificationService.success(
                'Success',
                'Transporteur enregistré'
            )
        } catch (e) {
            this.notificationService.error(
                'Erreur',
                'Erreur d\'enregistrement'
            )
        }
    }
}