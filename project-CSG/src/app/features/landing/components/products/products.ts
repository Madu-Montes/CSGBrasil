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
      name: 'Camiseta',
      description:
        'Vista a comunidade e leve a identidade da CSG com você.',
      price: 54.99,
      image: 'assets/images/products/t-shirt.png',
      purchaseType: 'whatsapp',
      purchaseUrl: '#',
    },
    {
      name: 'Caneca CYBER',
      description:
        'Para acompanhar seus estudos, projetos e aquela sessão de código.',
      price: 39.99,
      image: 'assets/images/products/caneca.png',
      purchaseType: 'shopee',
      purchaseUrl: '#',
    },
    {
      name: 'Ecobag CSG',
      description:
        'Prática, estilosa e com a identidade da nossa comunidade.',
      price: 19.99,
      image: 'assets/images/products/ecobag.png',
      purchaseType: 'whatsapp',
      purchaseUrl: '#',
    },
    {
      name: 'Moletom',
      description:
        'Um moletom quentinho para deixar você aquecido no setup',
      price: 80.0,
      image: 'assets/images/products/moletom.png',
      purchaseType: 'shopee',
      purchaseUrl: '#',
    },
    {
      name: 'Touca',
      description:
        'Uma touca para deixar no estilo cyber.',
      price: 30.0,
      image: 'assets/images/products/touca.png',
      purchaseType: 'shopee',
      purchaseUrl: '#',
    },
        {
      name: 'Porta copo',
      description:
        'Um porta copos para seu café',
      price: 15.0,
      image: 'assets/images/products/porta-copos.png',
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
