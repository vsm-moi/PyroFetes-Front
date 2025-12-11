import {Component, inject, viewChild} from '@angular/core';
import {Search} from "../../components/search/search";
import {ModalButton} from "../../components/modal-button/modal-button";
import {SupplierTable} from "../../components/supplier-table/supplier-table";
import {SupplierForm} from "../../components/supplier-form/supplier-form";
import {SuppliersService} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";

@Component({
  selector: 'app-supplier',
    imports: [
        Search,
        SupplierForm,
        SupplierTable,
        ModalButton
    ],
  templateUrl: './supplier.html',
  styleUrl: './supplier.css',
})
export class Supplier {
    modal = viewChild.required<ModalButton>('modalButton');
    createSupplier = viewChild.required<SupplierForm>('supplierForm');
    supplierTable = viewChild.required<SupplierTable>('supplierTable');
    private suppliersService = inject(SuppliersService);
    private notificationService = inject(NzNotificationService)

    async onModalOk() {
        await this.addSupplier()
        this.createSupplier().supplierForm.reset();
        this.modal().isVisible = false;
        await this.supplierTable().fetchSuppliers()
    }

    onModalCancel() {
        this.modal().isVisible = false;
    }

    onSupplierSearch(query: string) {
        this.supplierTable().applySearch(query);
    }

    async addSupplier() {
        if (this.createSupplier().supplierForm.invalid)
        {
            this.notificationService.error(
                'Erreur',
                'Erreur d\'écriture dans le formulaire'
            )
        }
        try {
            const suppliers = this.createSupplier().supplierForm.getRawValue();
            await firstValueFrom(this.suppliersService.createSupplierEndpoint(suppliers))

            this.notificationService.success(
                'Success',
                'Fournisseur enregistré'
            )
        } catch (e) {
            this.notificationService.error(
                'Erreur',
                'Erreur d\'enregistrement'
            )
        }
    }
}
