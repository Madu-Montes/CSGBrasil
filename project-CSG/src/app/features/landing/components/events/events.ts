import { Component } from '@angular/core';

interface Event {
  day: string;
  month: string;
  type: string;
  title: string;
  description: string;
  location: string;
  time: string;
  image: string;
  link: string;
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class Events {
  featuredEvent: Event = {
    day: '14',
    month: 'NOV',
    type: 'Evento',
    title: 'BSides Brasília 2026',
    description:
      'Conferência de segurança da informação organizada por profissionais e entusiastas da área.',
    location: 'Presencial',
    time: '08:30',
    image: 'assets/images/events/BSidesBSB2026.png',
    link: 'https://www.sympla.com.br/evento/security-bsides-brasilia-bsidesbsb-2026/3572551'
  };

  events: Event[] = [
    {
      day: '24',
      month: 'SET',
      type: 'Mentoria',
      title: 'Carreira em Cybersecurity',
      description: '',
      location: 'Online',
      time: '19:00',
      image: '',
      link: '#'
    },
    {
      day: '08',
      month: 'OUT',
      type: 'Palestra',
      title: 'Mulheres na Segurança',
      description: '',
      location: 'Online',
      time: '19:30',
      image: '',
      link: '#'
    },
    {
      day: '22',
      month: 'OUT',
      type: 'Workshop',
      title: 'Fundamentos de Segurança',
      description: '',
      location: 'Online',
      time: '19:00',
      image: '',
      link: '#'
    }
  ];
}
