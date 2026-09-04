import { Component, ElementRef, ViewChild } from '@angular/core';

type PurchaseType = 'whatsapp' | 'shopee';

interface Product {
  name: string;
  description: string;
  price: number;
  image: string;
  purchaseType: PurchaseType;
  purchaseUrl: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  @ViewChild('carousel')
  carousel!: ElementRef<HTMLDivElement>;

  products: Product[] = [
    {
      name: 'Camiseta CSG',
      description:
        'Vista a comunidade e leve a identidade da CSG com você.',
      price: 59.9,
      image: 'assets/images/products/camiseta-csg.jpg',
      purchaseType: 'whatsapp',
      purchaseUrl: '#',
    },
    {
      name: 'Caneca CSG',
      description:
        'Para acompanhar seus estudos, projetos e aquela sessão de código.',
      price: 39.9,
      image: 'assets/images/products/caneca-csg.jpg',
      purchaseType: 'shopee',
      purchaseUrl: '#',
    },
    {
      name: 'Ecobag CSG',
      description:
        'Prática, estilosa e com a identidade da nossa comunidade.',
      price: 34.9,
      image: 'assets/images/products/ecobag-csg.jpg',
      purchaseType: 'whatsapp',
      purchaseUrl: '#',
    },
    {
      name: 'Adesivos CSG',
      description:
        'Um pack para deixar seu notebook com mais personalidade.',
      price: 19.9,
      image: 'assets/images/products/adesivos-csg.jpg',
      purchaseType: 'shopee',
      purchaseUrl: '#',
    },
    {
      name: 'Touca CSG',
      description:
        'Uma touca para deixar no estilo cyber.',
      price: 19.9,
      image: 'assets/images/products/adesivos-csg.jpg',
      purchaseType: 'shopee',
      purchaseUrl: '#',
    },
        {
      name: 'Mousepad CSG',
      description:
        'Uma touca para deixar no estilo cyber.',
      price: 19.9,
      image: 'assets/images/products/adesivos-csg.jpg',
      purchaseType: 'shopee',
      purchaseUrl: '#',
    },
  ];

  scroll(direction: 'prev' | 'next'): void {
    const element = this.carousel.nativeElement;

    const amount = element.clientWidth * 0.85;

    element.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  }

  getPurchaseLabel(product: Product): string {
    return product.purchaseType === 'shopee'
      ? 'Comprar na Shopee'
      : 'Comprar pelo WhatsApp';
  }
}
