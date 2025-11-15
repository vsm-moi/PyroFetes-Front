import { Component } from '@angular/core';
import {ProductInfo} from "../../interfaces/product.interface";

@Component({
  selector: 'app-product-table',
  imports: [],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTable {
    static listOfProducts: ProductInfo[] = [
        { reference: 'REF-1000', name: 'Produit 1', supplier: [1,2], duration: 12, caliber: 'A', approvalNumber: 'APP-2000', weight: 10, nec: 5000, image: 'https://picsum.photos/200/200?random=1', link: 'https://example.com/product/1', minimalQuantity: 5 },
        { reference: 'REF-1001', name: 'Produit 2', supplier: [2,3], duration: 15, caliber: 'B', approvalNumber: 'APP-2001', weight: 12, nec: 5001, image: 'https://picsum.photos/200/200?random=2', link: 'https://example.com/product/2', minimalQuantity: 8 },
        { reference: 'REF-1002', name: 'Produit 3', supplier: [3,4], duration: 10, caliber: 'C', approvalNumber: 'APP-2002', weight: 8, nec: 5002, image: 'https://picsum.photos/200/200?random=3', link: 'https://example.com/product/3', minimalQuantity: 6 },
        { reference: 'REF-1003', name: 'Produit 4', supplier: [1,5], duration: 20, caliber: 'A', approvalNumber: 'APP-2003', weight: 15, nec: 5003, image: 'https://picsum.photos/200/200?random=4', link: 'https://example.com/product/4', minimalQuantity: 7 },
        { reference: 'REF-1004', name: 'Produit 5', supplier: [2,6], duration: 18, caliber: 'B', approvalNumber: 'APP-2004', weight: 14, nec: 5004, image: 'https://picsum.photos/200/200?random=5', link: 'https://example.com/product/5', minimalQuantity: 5 },
        { reference: 'REF-1005', name: 'Produit 6', supplier: [3,7], duration: 22, caliber: 'C', approvalNumber: 'APP-2005', weight: 16, nec: 5005, image: 'https://picsum.photos/200/200?random=6', link: 'https://example.com/product/6', minimalQuantity: 9 },
        { reference: 'REF-1006', name: 'Produit 7', supplier: [4,8], duration: 17, caliber: 'A', approvalNumber: 'APP-2006', weight: 13, nec: 5006, image: 'https://picsum.photos/200/200?random=7', link: 'https://example.com/product/7', minimalQuantity: 6 },
        { reference: 'REF-1007', name: 'Produit 8', supplier: [5,9], duration: 14, caliber: 'B', approvalNumber: 'APP-2007', weight: 11, nec: 5007, image: 'https://picsum.photos/200/200?random=8', link: 'https://example.com/product/8', minimalQuantity: 8 },
        { reference: 'REF-1008', name: 'Produit 9', supplier: [6,10], duration: 19, caliber: 'C', approvalNumber: 'APP-2008', weight: 17, nec: 5008, image: 'https://picsum.photos/200/200?random=9', link: 'https://example.com/product/9', minimalQuantity: 7 },
        { reference: 'REF-1009', name: 'Produit 10', supplier: [1,2], duration: 21, caliber: 'A', approvalNumber: 'APP-2009', weight: 18, nec: 5009, image: 'https://picsum.photos/200/200?random=10', link: 'https://example.com/product/10', minimalQuantity: 6 },
        { reference: 'REF-1010', name: 'Produit 11', supplier: [2,3], duration: 13, caliber: 'B', approvalNumber: 'APP-2010', weight: 12, nec: 5010, image: 'https://picsum.photos/200/200?random=11', link: 'https://example.com/product/11', minimalQuantity: 5 },
        { reference: 'REF-1011', name: 'Produit 12', supplier: [3,4], duration: 16, caliber: 'C', approvalNumber: 'APP-2011', weight: 14, nec: 5011, image: 'https://picsum.photos/200/200?random=12', link: 'https://example.com/product/12', minimalQuantity: 7 },
        { reference: 'REF-1012', name: 'Produit 13', supplier: [1,5], duration: 20, caliber: 'A', approvalNumber: 'APP-2012', weight: 15, nec: 5012, image: 'https://picsum.photos/200/200?random=13', link: 'https://example.com/product/13', minimalQuantity: 6 },
        { reference: 'REF-1013', name: 'Produit 14', supplier: [2,6], duration: 11, caliber: 'B', approvalNumber: 'APP-2013', weight: 10, nec: 5013, image: 'https://picsum.photos/200/200?random=14', link: 'https://example.com/product/14', minimalQuantity: 9 },
        { reference: 'REF-1014', name: 'Produit 15', supplier: [3,7], duration: 18, caliber: 'C', approvalNumber: 'APP-2014', weight: 16, nec: 5014, image: 'https://picsum.photos/200/200?random=15', link: 'https://example.com/product/15', minimalQuantity: 8 },
        { reference: 'REF-1015', name: 'Produit 16', supplier: [4,8], duration: 17, caliber: 'A', approvalNumber: 'APP-2015', weight: 13, nec: 5015, image: 'https://picsum.photos/200/200?random=16', link: 'https://example.com/product/16', minimalQuantity: 5 },
        { reference: 'REF-1016', name: 'Produit 17', supplier: [5,9], duration: 14, caliber: 'B', approvalNumber: 'APP-2016', weight: 11, nec: 5016, image: 'https://picsum.photos/200/200?random=17', link: 'https://example.com/product/17', minimalQuantity: 6 },
        { reference: 'REF-1017', name: 'Produit 18', supplier: [6,10], duration: 22, caliber: 'C', approvalNumber: 'APP-2017', weight: 17, nec: 5017, image: 'https://picsum.photos/200/200?random=18', link: 'https://example.com/product/18', minimalQuantity: 7 },
        { reference: 'REF-1018', name: 'Produit 19', supplier: [1,2], duration: 19, caliber: 'A', approvalNumber: 'APP-2018', weight: 15, nec: 5018, image: 'https://picsum.photos/200/200?random=19', link: 'https://example.com/product/19', minimalQuantity: 6 },
        { reference: 'REF-1019', name: 'Produit 20', supplier: [2,3], duration: 16, caliber: 'B', approvalNumber: 'APP-2019', weight: 14, nec: 5019, image: 'https://picsum.photos/200/200?random=20', link: 'https://example.com/product/20', minimalQuantity: 5 },
        { reference: 'REF-1020', name: 'Produit 21', supplier: [3,4], duration: 21, caliber: 'C', approvalNumber: 'APP-2020', weight: 18, nec: 5020, image: 'https://picsum.photos/200/200?random=21', link: 'https://example.com/product/21', minimalQuantity: 7 },
        { reference: 'REF-1021', name: 'Produit 22', supplier: [1,5], duration: 15, caliber: 'A', approvalNumber: 'APP-2021', weight: 12, nec: 5021, image: 'https://picsum.photos/200/200?random=22', link: 'https://example.com/product/22', minimalQuantity: 8 },
        { reference: 'REF-1022', name: 'Produit 23', supplier: [2,6], duration: 13, caliber: 'B', approvalNumber: 'APP-2022', weight: 11, nec: 5022, image: 'https://picsum.photos/200/200?random=23', link: 'https://example.com/product/23', minimalQuantity: 6 },
        { reference: 'REF-1023', name: 'Produit 24', supplier: [3,7], duration: 12, caliber: 'C', approvalNumber: 'APP-2023', weight: 10, nec: 5023, image: 'https://picsum.photos/200/200?random=24', link: 'https://example.com/product/24', minimalQuantity: 9 },
        { reference: 'REF-1024', name: 'Produit 25', supplier: [4,8], duration: 17, caliber: 'A', approvalNumber: 'APP-2024', weight: 13, nec: 5024, image: 'https://picsum.photos/200/200?random=25', link: 'https://example.com/product/25', minimalQuantity: 7 },
        { reference: 'REF-1025', name: 'Produit 26', supplier: [5,9], duration: 18, caliber: 'B', approvalNumber: 'APP-2025', weight: 14, nec: 5025, image: 'https://picsum.photos/200/200?random=26', link: 'https://example.com/product/26', minimalQuantity: 6 },
        { reference: 'REF-1026', name: 'Produit 27', supplier: [6,10], duration: 20, caliber: 'C', approvalNumber: 'APP-2026', weight: 16, nec: 5026, image: 'https://picsum.photos/200/200?random=27', link: 'https://example.com/product/27', minimalQuantity: 5 },
        { reference: 'REF-1027', name: 'Produit 28', supplier: [1,2], duration: 15, caliber: 'A', approvalNumber: 'APP-2027', weight: 12, nec: 5027, image: 'https://picsum.photos/200/200?random=28', link: 'https://example.com/product/28', minimalQuantity: 8 },
        { reference: 'REF-1028', name: 'Produit 29', supplier: [2,3], duration: 14, caliber: 'B', approvalNumber: 'APP-2028', weight: 11, nec: 5028, image: 'https://picsum.photos/200/200?random=29', link: 'https://example.com/product/29', minimalQuantity: 7 },
        { reference: 'REF-1029', name: 'Produit 30', supplier: [3,4], duration: 19, caliber: 'C', approvalNumber: 'APP-2029', weight: 17, nec: 5029, image: 'https://picsum.photos/200/200?random=30', link: 'https://example.com/product/30', minimalQuantity: 6 },
    ];
}
