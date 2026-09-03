import { Component } from '@angular/core';

interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

interface FooterLink {
  label: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  socialLinks: SocialLink[] = [
    {
      name: 'Instagram',
      icon: '◎',
      url: '#',
    },
    {
      name: 'LinkedIn',
      icon: 'in',
      url: '#',
    },
    {
      name: 'YouTube',
      icon: '▶',
      url: '#',
    },
    {
      name: 'GitHub',
      icon: '◉',
      url: '#',
    },
  ];

  footerLinks: FooterLink[] = [
    {
      label: 'Código de Conduta',
      url: '#',
    },
    {
      label: 'Seja uma Embaixadora',
      url: '#',
    },
    {
      label: 'Parcerias',
      url: '#parceiros',
    },
    {
      label: 'Perguntas Frequentes',
      url: '#',
    },
  ];

  readonly currentYear = new Date().getFullYear();
}
