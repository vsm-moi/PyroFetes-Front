export * from './customers.service';
import {CustomersService} from './customers.service';

export * from './deliverers.service';
import {DeliverersService} from './deliverers.service';

export * from './deliverynotes.service';
import {DeliverynotesService} from './deliverynotes.service';

export * from './prices.service';
import {PricesService} from './prices.service';

export * from './products.service';
import {ProductsService} from './products.service';

export * from './purchaseorders.service';
import {PurchaseordersService} from './purchaseorders.service';

export * from './quotations.service';
import {QuotationsService} from './quotations.service';

export * from './refresh.service';
import {RefreshService} from './refresh.service';

export * from './settings.service';
import {SettingsService} from './settings.service';

export * from './suppliers.service';
import {SuppliersService} from './suppliers.service';

export * from './user.service';
import {UserService} from './user.service';

export * from './users.service';
import {UsersService} from './users.service';

export * from './warehouseproducts.service';
import {WarehouseproductsService} from './warehouseproducts.service';

export * from './warehouses.service';
import {WarehousesService} from './warehouses.service';

export const APIS = [CustomersService, DeliverersService, DeliverynotesService, PricesService, ProductsService, PurchaseordersService, QuotationsService, RefreshService, SettingsService, SuppliersService, UserService, UsersService, WarehouseproductsService, WarehousesService];
