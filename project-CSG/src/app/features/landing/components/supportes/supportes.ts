import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';

interface Supporter {
  name: string;
  logo: string;
  website?: string;
}

@Component({
  selector: 'app-supportes',
  standalone: true,
  imports: [],
  templateUrl: './supportes.html',
  styleUrl: './supportes.scss',
})
export class Supportes implements AfterViewInit, OnDestroy {
  @ViewChild('carousel')
  carousel!: ElementRef<HTMLElement>;

  supportes: Supporter[] = [
    {
      name: 'IAM Brasil',
      logo: 'assets/images/supporters/IAM.png',
      website: 'https://iambrasil.com.br/',
    },
    {
      name: 'Oracle',
      logo: 'assets/images/supporters/Oracle.png',
      website: 'https://www.oracle.com/br/',
    },
    {
      name: 'Hekate, Inc.',
      logo: 'assets/images/supporters/Hekate.png',
      website: 'https://www.hekateinc.com/',
    },
  ];

  private autoplay?: ReturnType<typeof setInterval>;

  get hasCarousel(): boolean {
    return this.supportes.length > 3;
  }

  ngAfterViewInit(): void {
    this.startAutoplay();
  }

  scrollCarousel(direction: 'prev' | 'next'): void {
    const element = this.carousel?.nativeElement;

    if (!element) {
      return;
    }

    const amount = element.clientWidth;

    if (direction === 'next') {
      const isAtEnd =
        element.scrollLeft + element.clientWidth >=
        element.scrollWidth - 10;

      if (isAtEnd) {
        element.scrollTo({
          left: 0,
          behavior: 'smooth',
        });

        return;
      }

      element.scrollBy({
        left: amount,
        behavior: 'smooth',
      });

      return;
    }

    if (element.scrollLeft <= 10) {
      element.scrollTo({
        left: element.scrollWidth,
        behavior: 'smooth',
      });

      return;
    }

    element.scrollBy({
      left: -amount,
      behavior: 'smooth',
    });
  }

  private startAutoplay(): void {
    this.autoplay = setInterval(() => {
      this.scrollCarousel('next');
    }, 4500);
  }

  ngOnDestroy(): void {
    if (this.autoplay) {
      clearInterval(this.autoplay);
    }
  }
}
