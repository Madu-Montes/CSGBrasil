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
    url: 'https://forms.gle/i8gSbcmT3g3bn1ws7'
  },
  {
    title: 'Apoiador(a)',
    description: 'Apoie iniciativas conosco.',
    icon: 'fa-solid fa-handshake',
    url: 'https://forms.gle/6er1yTTiAfk9iFYJ6'
  },
  {
    title: 'Mentor(a)',
    description: 'Contribua para o futuro de alguém.',
    icon: 'fa-regular fa-heart',
    url: 'https://forms.gle/fzjWskQq6DNvY7qD9'
  },
  {
    title: 'Voluntário(a)',
    description: 'Compartilhe seu tempo e talento.',
    icon: 'fa-solid fa-hand-holding-heart',
    url: 'https://forms.gle/Ks7fGERXW7U9TJmm7'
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
