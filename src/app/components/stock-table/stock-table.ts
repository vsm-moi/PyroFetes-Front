import {Component, inject, OnInit, output, signal, viewChild} from '@angular/core';
import {NzTableComponent, NzThMeasureDirective} from "ng-zorro-antd/table";
import {ModalNav} from "../modal-nav/modal-nav";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {StockForm} from "../stock-form/stock-form";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {FormsModule} from "@angular/forms";
import {GetProductDto, ProductsService, WarehouseproductsService} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {first, firstValueFrom} from "rxjs";
import {NzCheckboxComponent} from "ng-zorro-antd/checkbox";

interface ProductWithQuantity extends GetProductDto {
    totalQuantity?: number;
}

@Component({
    selector: 'app-stock-table',
    imports: [
        NzTableComponent,
        ModalNav,
        NzIconDirective,
        StockForm,
        NzDividerComponent,
        FormsModule,
        NzThMeasureDirective,
        NzCheckboxComponent,
    ],
    templateUrl: './stock-table.html',
    styleUrl: './stock-table.css',
})

export class StockTable implements OnInit {
    private productsService = inject(ProductsService);
    private wareHousseProductsService = inject(WarehouseproductsService)
    private notificationService = inject(NzNotificationService)

    products = signal<ProductWithQuantity[]>([]);
    productsLoading = signal<boolean>(false);

    modal = viewChild.required<ModalNav>('modalNav');

    selectionChange = output<number[]>();
    productsTables = output<ProductWithQuantity[]>();

    selectedProduct: GetProductDto | null = null;
    checked: boolean = false;
    indeterminate: boolean = false;
    selectedIds: number[] = [];

    async ngOnInit() {
        await this.fetchProducts();
    }

    async fetchProducts() {
        this.productsLoading.set(true);
        try {
            const products = await firstValueFrom(this.productsService.getAllProductsEndpoint());

            const productsWithQuantity = await Promise.all(
                products.map(async (x) => {
                    try {
                        const quantity = await firstValueFrom(this.wareHousseProductsService.getTotalQuantityEndpoint(x.id));
                        return {
                            ...x,
                            totalQuantity: quantity.totalQuantity ?? 0
                        };
                    } catch {
                        return {
                            ...x,
                            totalQuantity: 0
                        };
                    }
                })
            );
            this.products.set(productsWithQuantity);
            this.productsTables.emit(productsWithQuantity);
        } catch {
            this.notificationService.error('Erreur', 'Erreur de communication avec l\'API');
        }
        this.productsLoading.set(false);
    }

    async delete(productId: number) {
        try {
            await firstValueFrom(this.productsService.deleteProductEndpoint(productId))
            this.notificationService.success('Success', 'Suppression effectuée');
        } catch {
            this.notificationService.error('Erreur', 'Impossible de supprimer la ligne');
        }
        await this.fetchProducts();
    }

    async edit(id: number, updateProductComponent: StockForm) {
        if (updateProductComponent.stockForm.invalid) {
            this.notificationService.error('Erreur', 'Erreur d\'écriture dans le formulaire')
            return;
        }
        try {
            const products = updateProductComponent.stockForm.getRawValue();
            await firstValueFrom(this.productsService.patchProductMinimalStockEndpoint(id, products));
            await this.fetchProducts();
            this.notificationService.success('Success', 'Limite de stock modifiée');
        } catch {
            this.notificationService.error('Erreur', 'Erreur lors de la modification');
        }
    }

    openEditModal(product: GetProductDto) {
        this.selectedProduct = {...product};
        this.modal().showModal();
    }

    async onModalOk(productId: number, updateProductComponent: StockForm, modal: ModalNav) {
        if (!this.selectedProduct) return;
        await this.edit(productId, updateProductComponent);
        updateProductComponent.stockForm.reset();
        modal.isVisible = false;
        await this.fetchProducts();
    }

    onModalCancel(modal: ModalNav) {
        modal.isVisible = false;
    }

    updateCheck(id: number, checked: boolean) {
        if (checked) {
            if (!this.selectedIds.includes(id)) {
                this.selectedIds.push(id);
            }
        } else this.selectedIds = this.selectedIds.filter(x => x !== id);
    }

    refreshCheckStatus() {
        const total = this.products().length;
        const checkedCount = this.selectedIds.length;

        this.checked = checkedCount === total;
        this.indeterminate = checkedCount > 0 && checkedCount < total;

        this.selectionChange.emit(this.selectedIds);
    }

    allCheck(checked: boolean) {
        this.products().forEach(x =>
            this.updateCheck(x.id, checked)
        );
        this.refreshCheckStatus();
    }

    onItemChecked(id: number, checked: boolean): void {
        this.updateCheck(id, checked);
        this.refreshCheckStatus();
    }
}