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
      url: 'https://www.instagram.com/cyber_securitygirlsbr/?source=omni_redirect',
    },
    {
      name: 'LinkedIn',
      icon: 'in',
      url: 'https://www.linkedin.com/company/cybersecuritygirlsbr/posts/?feedView=all',
    },
    {
      name: 'YouTube',
      icon: '▶',
      url: 'https://www.youtube.com/@cybersecuritygirlsbr7425',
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
