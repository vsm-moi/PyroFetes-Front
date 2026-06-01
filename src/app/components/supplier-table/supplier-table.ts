import {Component, inject, OnInit, signal, viewChild} from '@angular/core';
import {ModalNav} from "../modal-nav/modal-nav";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {NzTableComponent} from "ng-zorro-antd/table";
import {ModalButton} from "../modal-button/modal-button";
import {SupplierForm} from "../supplier-form/supplier-form";
import {GetPriceDto, GetSupplierDto, PricesService, SuppliersService} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";
import {PriceForm} from "../price-form/price-form";
import {AuthService} from "../../services/auth.service";

@Component({
    selector: 'app-supplier-table',
    imports: [
        ModalNav,
        NzDividerComponent,
        NzIconDirective,
        NzTableComponent,
        ModalButton,
        SupplierForm,
        PriceForm,
    ],
    templateUrl: './supplier-table.html',
    styleUrl: './supplier-table.css',
})

export class SupplierTable implements OnInit {
    private suppliersService = inject(SuppliersService);
    private pricesService = inject(PricesService);
    private notificationService = inject(NzNotificationService);
    private authService = inject(AuthService);

    suppliers = signal<GetSupplierDto[]>([]);
    suppliersLoading = signal<boolean>(false);
    admin = signal<boolean>(false);

    supplierModal = viewChild.required<ModalNav>('supplierModal');
    productModal = viewChild.required<ModalNav>('productModal');

    selectedSupplier: GetSupplierDto | null = null;
    selectedProduct: GetPriceDto | null = null;
    selectedProductSupplierId: number | null = null;

    async ngOnInit() {
        await this.fetchSuppliers();
        this.admin.set(this.authService.isAdmin());
    }

    async fetchSuppliers() {
        this.suppliersLoading.set(true);
        try {
            const suppliers = await firstValueFrom(this.suppliersService.getAllSuppliersEndpoint());
            this.suppliers.set(suppliers);
        } catch {
            this.notificationService.error('Erreur', 'Erreur de communication avec l\'API');
        }
        this.suppliersLoading.set(false);
    }

    async edit(id: number, updateSupplierComponent: SupplierForm) {
        if (updateSupplierComponent.supplierForm.invalid) {
            this.notificationService.error('Erreur', 'Erreur d\'écriture dans le formulaire');
            return;
        }
        try {
            const suppliers = updateSupplierComponent.supplierForm.getRawValue();
            await firstValueFrom(this.suppliersService.updateSupplierEndpoint(id, suppliers));
            this.notificationService.success('Success', 'Fournisseur modifié');
        } catch {
            this.notificationService.error('Erreur', 'Erreur lors de la modification');
        }
    }

    async delete(supplier: number) {
        try {
            await firstValueFrom(this.suppliersService.deleteSupplierEndpoint(supplier));
            this.notificationService.success('Succès', 'Suppression effectuée');
            await this.fetchSuppliers();
        } catch {
            this.notificationService.error('Erreur', 'Impossible de supprimer la ligne');
        }
    }

    openEditModal(supplier: GetSupplierDto) {
        this.selectedSupplier = {...supplier};
        this.supplierModal().showModal();
    }

    openEditProductModal(product: GetPriceDto, supplierId: number) {
        this.selectedProduct = {...product};
        this.selectedProductSupplierId = supplierId;
        this.productModal().showModal();
    }

    async onModalOk(supplierId: number | undefined, updateSupplierComponent: SupplierForm, modal: ModalNav) {
        if (!supplierId || !this.selectedSupplier) return;

        await this.edit(supplierId, updateSupplierComponent);
        updateSupplierComponent.supplierForm.reset();
        modal.isVisible = false;
        await this.fetchSuppliers();
    }

    async onModalProductOk(
        productId: number | undefined,
        supplierId: number | null | undefined,
        updateProductComponent: PriceForm,
        modal: ModalNav
    ) {
        if (productId == null || supplierId == null || !this.selectedProduct) {
            this.notificationService.error('Erreur', 'Identifiants produit ou fournisseur manquants');
            return;
        }

        await this.editPrice(productId, supplierId, updateProductComponent);
        updateProductComponent.priceForm.reset();
        this.onModalCancel(modal);
        await this.fetchSuppliers();
    }

    onModalCancel(modal: ModalNav) {
        modal.isVisible = false;
    }

    async editPrice(productId: number, supplierId: number, updateProductComponent: PriceForm) {
        if (updateProductComponent.priceForm.invalid) {
            this.notificationService.error('Erreur', 'Erreur d\'écriture dans le formulaire');
            return;
        }
        try {
            const formValue = updateProductComponent.priceForm.getRawValue();
            const body = {
                productId,
                supplierId,
                sellingPrice: Number(formValue.price),
            };
            await firstValueFrom(this.pricesService.patchPriceEndpoint(productId, supplierId, body));
            this.notificationService.success('Success', 'Prix modifié');
        } catch {
            this.notificationService.error('Erreur', 'Erreur lors de la modification');
        }
    }


    async deleteProduct(idProduct: number, idSupplier: number) {
        try {
            await firstValueFrom(this.suppliersService.deleteProductToSupplierEndpoint(idSupplier, idProduct));
            this.notificationService.success('Succès', 'Produit supprimé');
            await this.fetchSuppliers();
        } catch {
            this.notificationService.error('Erreur', 'Impossible de supprimer le produit');
        }
    }
}
