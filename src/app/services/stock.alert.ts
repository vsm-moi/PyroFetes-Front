import {inject, Injectable} from '@angular/core';
import {
    CreateDeliveryNoteDto,
    DeliverynotesService,
    GetProductDto, GetPurchaseOrderDto,
    GetSupplierDto,
    PurchaseordersService,
    WarehouseproductsService
} from "./api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";

@Injectable({
    providedIn: 'root',
})
export class StockAlert {
    private purchaseOrdersService = inject(PurchaseordersService);
    private deliveryNotesService = inject(DeliverynotesService);
    private notificationsService = inject(NzNotificationService);
    private wareHousseProductsService = inject(WarehouseproductsService);

    getBestSupplier(suppliers: GetSupplierDto[], products: GetProductDto[]) {
        let bestSupplier: GetSupplierDto = suppliers[0];
        let maxProducts = 0;

        const selectedProducts = products.map(x => x.id);

        suppliers.forEach(x => {
            const supplierProductsCount = x.prices.filter(p => selectedProducts.includes(p.productId)).length ?? 0;

            if (supplierProductsCount > maxProducts) {
                maxProducts = supplierProductsCount;
                bestSupplier = x;
            }
        })
        return bestSupplier;
    }

    async generatePurchaseOrder(products: GetProductDto[], suppliers: GetSupplierDto[]) {
        if (products.length) {
            const supplier = this.getBestSupplier(suppliers, products);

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

            try {
                const purchaseOrder: GetPurchaseOrderDto = await firstValueFrom(this.purchaseOrdersService.createPurchaseOrder({
                    purchaseConditions: "Non précisée - Commande automatique pour réapprovisionnement",
                    supplierId: supplier.id,
                    products: productsWithQuantity.map(x => {
                        const quantityAdded = (x.minimalQuantity - x.totalQuantity) + 10;
                        return {
                            productId: x.id,
                            quantity: quantityAdded
                        };
                    })
                }));

                const date = new Date().toISOString().split('T')[0];

                let trackingValue = 'TRK-AUTO-';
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

                await firstValueFrom(this.deliveryNotesService.createDeliveryNoteEndpoint({
                    trackingNumber: trackingValue,
                    supplierId: supplier.id,
                    delivererId: 1,
                    productQuantities: productQuantities
                }));
            } catch {
                this.notificationsService.error('Erreur', 'Erreur lors de la génération du bon de commande.');
            }
        }
    }
}
