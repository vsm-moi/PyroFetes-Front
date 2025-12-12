import {Component, inject, OnInit, signal, viewChild} from '@angular/core';
import {ModalNav} from "../modal-nav/modal-nav";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {NzTableComponent} from "ng-zorro-antd/table";
import {PurchaseOrderForm} from "../purchase-order-form/purchase-order-form";
import {ModalButton} from "../modal-button/modal-button";
import {GetPurchaseOrderDto, GetQuotationDto, PurchaseordersService} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";
import {FileService} from "../../services/file.service";
import {QuotationForm} from "../quotation-form/quotation-form";
import {DelivererForm} from "../deliverer-form/deliverer-form";

@Component({
  selector: 'app-purchase-order-table',
    imports: [
        ModalNav,
        NzDividerComponent,
        NzIconDirective,
        NzTableComponent,
        PurchaseOrderForm,
        ModalButton,
        DelivererForm,
    ],
  templateUrl: './purchase-order-table.html',
  styleUrl: './purchase-order-table.css',
})
export class PurchaseOrderTable implements OnInit {
    private purchaseOrdersService = inject(PurchaseordersService);
    private notificationService = inject(NzNotificationService);
    private fileService = inject(FileService);
    purchaseOrders = signal<GetPurchaseOrderDto[]>([]);
    purchaseOrdersLoading = signal<boolean>(false);
    modal = viewChild.required<ModalNav>('modalNav');

    async ngOnInit() {
        await this.fetchPurchaseOrder();
    }

    async fetchPurchaseOrder() {
        this.purchaseOrdersLoading.set(true)

        try {
            const purchaseOrders = await firstValueFrom(this.purchaseOrdersService.getAllPurchaseOrderEndpoint())
            this.purchaseOrders.set(purchaseOrders);
        } catch (e) {
            this.notificationService.error(
                'Erreur',
                'Erreur de communication avec l\'API'
            )
        }
        this.purchaseOrdersLoading.set(false)
    }

    async delete(purchaseOrderId:number) {
        this.purchaseOrdersLoading.set(true)
        try {
            await firstValueFrom(this.purchaseOrdersService.deletePurchaseOrderEndpoint(purchaseOrderId))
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
        this.purchaseOrdersLoading.set(false)
        await this.fetchPurchaseOrder();
    }

    async export(purchaseOrderId: number){
        this.purchaseOrdersLoading.set(true)
        try {
            const pdf = await firstValueFrom(
                this.purchaseOrdersService.getPurchaseOrderPdfEndpoint(purchaseOrderId, "response")
            );
            this.fileService.downloadBlob(pdf)
        } catch (e) {
            console.error(e);
            this.notificationService.error(
                'Erreur',
                'Impossible de générer un PDF'
            );
        }
        this.purchaseOrdersLoading.set(false)
    }

    transfer() {
        return
    }

    async edit(id: number, updatePurchaseOrderComponent: PurchaseOrderForm) {
        if (updatePurchaseOrderComponent.purchaseOrderForm.invalid) {
            this.notificationService.error(
                'Erreur',
                'Erreur d\'écriture dans le formulaire'
            )
            return;
        }

        try {
            const purchaseOrders = updatePurchaseOrderComponent.purchaseOrderForm.getRawValue();
            await firstValueFrom(this.purchaseOrdersService.patchPurchaseOrderPurchaseConditionsEndpoint(id, purchaseOrders))

            this.notificationService.success('Success', 'Bon de commande modifié')
        } catch (e) {
            this.notificationService.error('Erreur', 'Erreur lors de la modification')
        }
    }

    selectedPurchaseOrder: GetPurchaseOrderDto | null = null;
    openEditModal(purchaseOrder: GetPurchaseOrderDto) {
        this.selectedPurchaseOrder = { ...purchaseOrder };
        this.modal().showModal();
    }

    async onModalOk(id: number, updatePurchaseOrderComponent: PurchaseOrderForm, modal: ModalNav) {
        if (!this.selectedPurchaseOrder) return;

        await this.edit(id, updatePurchaseOrderComponent);
        updatePurchaseOrderComponent.purchaseOrderForm.reset();
        modal.isVisible = false;
        await this.fetchPurchaseOrder();
    }

    onModalCancel(modal: ModalNav) {
        modal.isVisible = false;
    }

    protected readonly PurchaseOrderForm = PurchaseOrderForm;
}
