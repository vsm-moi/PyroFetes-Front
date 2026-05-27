import {inject, Injectable} from '@angular/core';
import {GetProductDto, GetSupplierDto, PurchaseordersService, WarehouseproductsService} from "./api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {firstValueFrom} from "rxjs";

@Injectable({
    providedIn: 'root',
})
export class StockAlert {
    private purchaseOrdersService = inject(PurchaseordersService);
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
                await firstValueFrom(this.purchaseOrdersService.createPurchaseOrder({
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
            } catch {
                this.notificationsService.error('Erreur', 'Erreur lors de la génération du bon de commande.');
            }
        }
    }
}
