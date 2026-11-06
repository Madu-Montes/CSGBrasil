import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  standalone: true,
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  isJoinModalOpen = false;

participationOptions = [
  {
    title: 'Embaixador(a)',
    description: 'Represente a CSG na sua região.',
    icon: 'fa-solid fa-location-dot',
    url: ''
  },
  {
    title: 'Parceiro(a)',
    description: 'Apoie iniciativas conosco.',
    icon: 'fa-solid fa-handshake',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSdPsw9RfM_nPHVsnTTIbSIpU_jh6--4rMDOo0WlBb1T_yg3tg/viewform?usp=sharing&ouid=110553658825822818413'
  },
  {
    title: 'Mentor(a)',
    description: 'Contribua para o futuro de alguém.',
    icon: 'fa-regular fa-heart',
    url: '' // Inserir formulário de Apoiador
  },
  {
    title: 'Voluntário(a)',
    description: 'Compartilhe seu tempo e talento.',
    icon: 'fa-solid fa-hand-holding-heart',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSeuenhuOHWtbJ59ZLVyZGbOk2RPdA4YZsVBc2RCdpCzIkrtrw/viewform?usp=dialog'
  }
];

openJoinModal(): void {
  this.isJoinModalOpen = true;
  document.body.style.overflow = 'hidden';
}

closeJoinModal(): void {
  this.isJoinModalOpen = false;
  document.body.style.overflow = '';
}

openParticipationForm(url: string): void {
  if (!url) {
    return;
  }

  window.open(url, '_blank', 'noopener,noreferrer');
  this.closeJoinModal();
}
}
