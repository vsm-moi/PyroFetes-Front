import {Component, inject, OnInit, signal, viewChild} from '@angular/core';
import {ModalNav} from "../modal-nav/modal-nav";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {NzTableComponent} from "ng-zorro-antd/table";
import {PurchaseOrderForm} from "../purchase-order-form/purchase-order-form";
import {ModalButton} from "../modal-button/modal-button";
import {
    CreateDeliveryNoteDto,
    DeliverynotesService,
    GetDeliveryNoteDto, GetProductDeliveryDto,
    GetPurchaseOrderDto,
    GetPurchaseProductDto,
    PurchaseordersService,
    PurchaseproductsService
} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";
import {FileService} from "../../services/file.service";
import {QuantityForm} from "../quantity-form/quantity-form";
import {PurchaseOrder} from "../../pages/purchase-order/purchase-order";

@Component({
    selector: 'app-purchase-order-table',
    imports: [
        ModalNav,
        NzDividerComponent,
        NzIconDirective,
        NzTableComponent,
        PurchaseOrderForm,
        ModalButton,
        QuantityForm,
    ],
    templateUrl: './purchase-order-table.html',
    styleUrl: './purchase-order-table.css',
})
export class PurchaseOrderTable implements OnInit {
    private purchaseOrdersService = inject(PurchaseordersService);
    private notificationService = inject(NzNotificationService);
    private fileService = inject(FileService);
    private purchaseProductService = inject(PurchaseproductsService);
    private deliveryNoteService = inject(DeliverynotesService);
    purchaseOrders = signal<GetPurchaseOrderDto[]>([]);
    purchaseOrdersLoading = signal<boolean>(false);
    modal = viewChild.required<ModalNav>('modalNav');
    modalQuantity = viewChild.required<ModalNav>('modalQuantity');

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

    async delete(purchaseOrderId: number) {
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

    async export(purchaseOrderId: number) {
        this.purchaseOrdersLoading.set(true)
        try {
            const pdf = await firstValueFrom(
                this.purchaseOrdersService.getPurchaseOrderPdfEndpoint(purchaseOrderId, "response")
            );
            this.fileService.downloadBlob(pdf)
        } catch (e) {
            this.notificationService.error(
                'Erreur',
                'Impossible de générer un PDF'
            );
        }
        this.purchaseOrdersLoading.set(false)
    }

    async transfer(purchaseOrder: GetPurchaseOrderDto) {
        this.purchaseOrdersLoading.set(true);
        try {
            const today = new Date();
            const date = today.toISOString().split('T')[0]; // yyyy-mm-dd

            const futureDate = new Date(today);
            futureDate.setMonth(today.getMonth() + 2);
            const yyyy = futureDate.getFullYear();
            const mm = (futureDate.getMonth() + 1).toString().padStart(2, '0');
            const dd = futureDate.getDate().toString().padStart(2, '0');
            const estimateDate = `${yyyy}-${mm}-${dd}`;

            let trackingValue = 'TRK-';
            const idStr = purchaseOrder.id?.toString() ?? '';
            if (idStr.length < 2) trackingValue += '00' + idStr + '-' + date;
            else if (idStr.length < 3) trackingValue += '0' + idStr + '-' + date;
            else trackingValue += idStr.substring(0, 3) + date.replace(/-/g, '');

            const productQuantities: Record<number, number> = {};
            purchaseOrder.products?.forEach(p => {
                if (p.productId != null && p.quantity != null) {
                    productQuantities[p.productId] = p.quantity;
                }
            });

            const deliveryNoteDto: CreateDeliveryNoteDto = {
                trackingNumber: trackingValue,
                expeditionDate: date,
                estimateDeliveryDate: estimateDate,
                delivererId: 1,
                productQuantities: productQuantities
            };

            await firstValueFrom(this.deliveryNoteService.createDeliveryNoteEndpoint(deliveryNoteDto));
            this.notificationService.success('Succès', 'Bon de livraison créé avec succès');
        } catch (e) {
            console.error(e);
            this.notificationService.error('Erreur', 'Erreur lors du transfert');
        }
        this.purchaseOrdersLoading.set(false);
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

    async deleteProduct(productId: number, purchaseOrderId: number) {
        this.purchaseOrdersLoading.set(true)
        try {
            await firstValueFrom(this.purchaseProductService.deletePurchaseProductEndpoint(productId, purchaseOrderId))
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

    async editQuantity(productId: number, purchaseOrderId: number, updateQuantityComponent: QuantityForm) {
        if (updateQuantityComponent.quantityForm.invalid) {
            this.notificationService.error(
                'Erreur',
                'Erreur d\'écriture dans le formulaire'
            )
            return;
        }

        try {
            const quantity = updateQuantityComponent.quantityForm.getRawValue();
            await firstValueFrom(this.purchaseProductService.patchPurchaseProductQuantityEndpoint(productId, purchaseOrderId, quantity))

            this.notificationService.success('Success', 'Quantité modifiée')
        } catch (e) {
            this.notificationService.error('Erreur', 'Erreur lors de la modification')
        }
    }

    selectedPurchaseOrder: GetPurchaseOrderDto | null = null;

    openEditModal(purchaseOrder: GetPurchaseOrderDto) {
        this.selectedPurchaseOrder = {...purchaseOrder};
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

    selectedQuantity: GetPurchaseProductDto | null = null;

    openEditQuantityModal(quantity: GetPurchaseProductDto) {
        this.selectedQuantity = {...quantity};
        this.modalQuantity().showModal();
    }

    async onModalQuantityOk(productId: number, purchaseOrderId: number, updateQuantityComponent: QuantityForm, modal: ModalNav) {
        if (!this.selectedQuantity) return;

        await this.editQuantity(productId, purchaseOrderId, updateQuantityComponent);
        updateQuantityComponent.quantityForm.reset();
        modal.isVisible = false;
        await this.fetchPurchaseOrder();
    }
}
