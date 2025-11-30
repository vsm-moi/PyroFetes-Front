import {Component, inject, OnInit, signal, viewChild} from '@angular/core';
import {ModalNav} from "../modal-nav/modal-nav";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {NzTableComponent} from "ng-zorro-antd/table";
import {ModalButton} from "../modal-button/modal-button";
import {SupplierForm} from "../supplier-form/supplier-form";
import {GetPriceDto, GetSupplierDto, SuppliersService} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";

@Component({
    selector: 'app-supplier-table',
    imports: [
        ModalNav,
        NzDividerComponent,
        NzIconDirective,
        NzTableComponent,
        ModalButton,
        SupplierForm,
    ],
    templateUrl: './supplier-table.html',
    styleUrl: './supplier-table.css',
})

export class SupplierTable implements OnInit {
    private suppliersService = inject(SuppliersService);
    private notificationService = inject(NzNotificationService)
    suppliers = signal<GetSupplierDto[]>([]);
    suppliersLoading = signal<boolean>(false);
    updateSupplier = viewChild.required<SupplierForm>('supplierForm');
    modal = viewChild.required<ModalNav>('modalNav');

    async ngOnInit() {
        await this.fetchSuppliers();
    }

    async fetchSuppliers() {
        this.suppliersLoading.set(true)

        try {
            const suppliers = await firstValueFrom(this.suppliersService.getAllSuppliersEndpoint())
            this.suppliers.set(suppliers);
        } catch (e) {
            this.notificationService.error(
                'Erreur',
                'Erreur de communication avec l\'API'
            )
        }
        this.suppliersLoading.set(false)
    }

    async delete(supplier:number) {
        try {
            await firstValueFrom(this.suppliersService.deleteSupplierEndpoint(supplier))
            this.notificationService.success(
                'Success',
                'Suppression effectuée'
            )
        } catch (e) {
            this.notificationService.error(
                'Erreur',
                'Impossible de supprimer la ligne'
            )
        }
        await this.fetchSuppliers();
    }

    async edit(id: number, updateSupplierComponent: SupplierForm) {
        if (updateSupplierComponent.supplierForm.invalid) {
            this.notificationService.error(
                'Erreur',
                'Erreur d\'écriture dans le formulaire'
            )
            return;
        }

        try {

            const suppliers = updateSupplierComponent.supplierForm.getRawValue();
            await firstValueFrom(this.suppliersService.updateSupplierEndpoint(id, suppliers))

            this.notificationService.success(
                'Success',
                'Fournisseur modifié'
            )
        } catch (e) {
            console.error(e);
            this.notificationService.error(
                'Erreur',
                'Erreur lors de la modification'
            )
        }
    }

    selectedSupplier: GetSupplierDto | null = null;
    openEditModal(supplier: GetSupplierDto) {
        this.selectedSupplier = { ...supplier };
        this.modal().showModal();
    }

    async onModalOk(supplierId: number, updateSupplierComponent: SupplierForm, modal: ModalNav) {
        if (!this.selectedSupplier) return;

        await this.edit(supplierId, updateSupplierComponent);
        updateSupplierComponent.supplierForm.reset();
        modal.isVisible = false;
        await this.fetchSuppliers();
    }

    onModalCancel(modal: ModalNav) {
        modal.isVisible = false;
    }
}