import { Component } from '@angular/core';

interface Supporte {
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
export class Supportes {
  supportes: Supporte[] = [
    {
      name: 'Tempest Security',
      logo: '/assets/images/Tempest.png',
      website: 'https://www.tempest.com.br/',
    },
    {
      name: 'IAM Brasil',
      logo: 'assets/images/IAM.png',
      website: 'https://www.iambrasil.com.br/',
    },
    {
      name: 'Oracle',
      logo: 'assets/images/Oracle.png',
      website: 'https://www.oracle.com/br/',
    },
    {
      name: 'Hekate, Inc.',
      logo: 'assets/images/Hekate.png',
      website: 'https://www.hekate.io/',
    },
  ];

  readonly supporteContactUrl = '#';
}
