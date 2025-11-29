import {Component, inject, OnInit, output, signal, viewChild} from '@angular/core';
import {NzTableComponent, NzThMeasureDirective} from "ng-zorro-antd/table";
import {ModalNav} from "../modal-nav/modal-nav";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {StockForm} from "../stock-form/stock-form";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {FormsModule} from "@angular/forms";
import {NzCheckboxComponent} from "ng-zorro-antd/checkbox";
import {GetProductDto, ProductsService} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";

@Component({
    selector: 'app-stock-table',
    imports: [
        NzTableComponent,
        ModalNav,
        NzIconDirective,
        StockForm,
        NzDividerComponent,
        FormsModule,
        NzCheckboxComponent,
        NzThMeasureDirective,
    ],
    templateUrl: './stock-table.html',
    styleUrl: './stock-table.css',
})

export class StockTable implements OnInit {
    private productsService = inject(ProductsService);
    private notificationService = inject(NzNotificationService)
    products = signal<GetProductDto[]>([]);
    productsLoading = signal<boolean>(false);
    updateProduct = viewChild.required<StockForm>('stockForm');
    modal = viewChild.required<ModalNav>('modalNav');

    checked = false;
    indeterminate = false;
    setOfCheckedId = new Set<number>();
    selectionChange = output<boolean>()
    currentPageData: GetProductDto[] = [];

    get hasSelection(): boolean {
        return this.setOfCheckedId.size > 0;
    }

    updateCheckedSet(id: number, checked: boolean): void {
        if (checked) this.setOfCheckedId.add(id);
        else this.setOfCheckedId.delete(id);
    }

    onItemChecked(id: number, checked: boolean): void {
        this.updateCheckedSet(id, checked);
        this.refreshCheckedStatus();
    }

    onAllChecked(checked: boolean): void {
        this.currentPageData.forEach(item =>
            this.updateCheckedSet(item.id, checked)
        );
        this.refreshCheckedStatus();
    }

    onCurrentPageDataChange($event: GetProductDto[]): void {
        this.currentPageData = $event;
        this.refreshCheckedStatus();
    }

    refreshCheckedStatus(): void {
        const total = this.currentPageData.length;
        const checkedCount = this.currentPageData.filter(p => this.setOfCheckedId.has(p.id)).length;

        this.checked = checkedCount === total;
        this.indeterminate = checkedCount > 0 && checkedCount < total;

        setTimeout(() => this.selectionChange.emit(this.hasSelection));
    }

    get selectedIds() {
        return Array.from(this.setOfCheckedId);
    }

    async ngOnInit() {
        await this.fetchProducts();
    }

    async fetchProducts() {
        this.productsLoading.set(true)

        try {
            const products = await firstValueFrom(this.productsService.getAllProductsEndpoint())
            this.products.set(products);
        } catch (e) {
            this.notificationService.error(
                'Erreur',
                'Erreur de communication avec l\'API'
            )
        }
        this.productsLoading.set(false)
    }

    async delete(productId:number) {
        try {
            await firstValueFrom(this.productsService.deleteProductEndpoint(productId))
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
        await this.fetchProducts();
    }

    async edit(id: number, updateProductComponent: StockForm) {
        if (updateProductComponent.stockForm.invalid) {
            this.notificationService.error(
                'Erreur',
                'Erreur d\'écriture dans le formulaire'
            )
            return;
        }

        try {

            const products = updateProductComponent.stockForm.getRawValue();
            await firstValueFrom(this.productsService.patchProductMinimalStockEndpoint(id, products))

            this.notificationService.success(
                'Success',
                'Limite de stock modifiée'
            )
        } catch (e) {
            console.error(e);
            this.notificationService.error(
                'Erreur',
                'Erreur lors de la modification'
            )
        }
    }

    selectedProduct: GetProductDto | null = null;
    openEditModal(product: GetProductDto) {
        this.selectedProduct = { ...product};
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
}