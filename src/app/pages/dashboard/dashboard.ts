import {Component, inject, signal} from '@angular/core';
import {InfoCard} from "../../components/info-card/info-card";
import {DeliveryValidator} from "../../components/delivery-validator/delivery-validator";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {DeliverersService, GetSupplierDto, ProductsService, SuppliersService} from "../../services/api";
import {firstValueFrom} from "rxjs";
import {StockAlert} from "../../services/stock.alert";

@Component({
    selector: 'app-dashboard',
    imports: [
        InfoCard,
        DeliveryValidator,
    ],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.css'
})

export class Dashboard {
    private productsService = inject(ProductsService);
    private deliverersService = inject(DeliverersService);
    private suppliersService = inject(SuppliersService);
    private notificationsService = inject(NzNotificationService);
    private stockAlertService = inject(StockAlert);

    deliversCount = signal<number>(0);
    suppliersCount = signal<number>(0);
    productsUnderLimitCount = signal<number>(0);
    suppliers = signal<GetSupplierDto[]>([]);

    async getDeliverers() {
        try {
            const deliverers = await firstValueFrom(this.deliverersService.getAllDelivererEndpoint());
            this.deliversCount.set(deliverers.length);
        } catch {
            this.notificationsService.error('Erreur', 'Impossible de charger les transporteurs');
        }
    }

    async getSuppliers() {
        try {
            const suppliers = await firstValueFrom(this.suppliersService.getAllSuppliersEndpoint());
            this.suppliers.set(suppliers);
            this.suppliersCount.set(suppliers.length);
        } catch {
            this.notificationsService.error('Erreur', 'Impossible de charger les fournisseurs');
        }
    }

    async getProductsUnderLimit() {
        try {
            const products = await firstValueFrom(this.productsService.getAllProductsUnderLimitEndpoint());
            this.productsUnderLimitCount.set(products.length);
            await this.stockAlertService.generatePurchaseOrder(products, this.suppliers());
        } catch {
            this.notificationsService.error('Error', 'Impossible de charger les produits.');
        }
    }

    async ngOnInit() {
        await this.getDeliverers();
        await this.getSuppliers();
        await this.getProductsUnderLimit();
    }
}
