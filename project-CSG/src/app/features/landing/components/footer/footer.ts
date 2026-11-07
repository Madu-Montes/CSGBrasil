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
    icon: 'assets/icons/instagram-logo.svg',
    url: 'https://www.instagram.com/cyber_securitygirlsbr/?source=omni_redirect',
  },
  {
    name: 'LinkedIn',
    icon: 'assets/icons/linkedin-logo.svg',
    url: 'https://www.linkedin.com/company/cybersecuritygirlsbr/posts/?feedView=all',
  },
  {
    name: 'YouTube',
    icon: 'assets/icons/youtube-logo.svg',
    url: 'https://www.youtube.com/@cybersecuritygirlsbr7425',
  },
  /*{
    name: 'GitHub',
    icon: 'assets/icons/github-logo.svg',
    url: '#',
  },*/
];

  footerLinks: FooterLink[] = [
    {
      label: 'Código de Conduta',
      url: '#',
    },
    {
      label: 'Seja uma Embaixadora',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSeuenhuOHWtbJ59ZLVyZGbOk2RPdA4YZsVBc2RCdpCzIkrtrw/viewform',
    },
    {
      label: 'Parcerias',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSdPsw9RfM_nPHVsnTTIbSIpU_jh6--4rMDOo0WlBb1T_yg3tg/viewform',
    },
    {
      label: 'Perguntas Frequentes',
      url: '#',
    },
  ];

  readonly currentYear = new Date().getFullYear();
}
