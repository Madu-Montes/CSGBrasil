
import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

interface CsgEvent {
  id: number;
  title: string;
  type: string;
  description: string;

  dateTime: string;

  modality: 'ONLINE' | 'PRESENTIAL';
  location: string;

  imageUrl: string | null;
  registrationUrl: string | null;

  status: 'DRAFT' | 'PUBLISHED' | 'CANCELED';
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class Events {

  allEvents: CsgEvent[] = [
    {
      id: 1,
      title: 'Cybersecurity Summit',
      type: 'Evento',
      description:
        'Encontro sobre segurança da informação e tecnologia.',
      dateTime: '2027-01-15T09:00:00-03:00',
      modality: 'PRESENTIAL',
      location: 'São Paulo, SP',
      imageUrl: 'assets/images/events/summit.png',
      registrationUrl: 'https://example.com/evento',
      status: 'PUBLISHED'
    },
    {
      id: 2,
      title: 'Mulheres na Segurança',
      type: 'Palestra',
      description:
        'Um encontro para compartilhar experiências na área de cybersecurity.',
      dateTime: '2027-01-23T19:30:00-03:00',
      modality: 'ONLINE',
      location: 'Online',
      imageUrl: null,
      registrationUrl: null,
      status: 'PUBLISHED'
    },
    {
      id: 3,
      title: 'Fundamentos de Segurança',
      type: 'Workshop',
      description:
        'Workshop introdutório sobre fundamentos de segurança.',
      dateTime: '2027-02-10T14:00:00-03:00',
      modality: 'ONLINE',
      location: 'Online',
      imageUrl: null,
      registrationUrl: null,
      status: 'PUBLISHED'
    },
    {
      id: 4,
      title: 'Evento em planejamento',
      type: 'Mentoria',
      description: 'Evento ainda não publicado.',
      dateTime: '2027-02-20T19:00:00-03:00',
      modality: 'ONLINE',
      location: 'Online',
      imageUrl: null,
      registrationUrl: null,
      status: 'DRAFT'
    }
  ];

  get upcomingEvents(): CsgEvent[] {
    const now = new Date();

    return this.allEvents
      .filter(event =>
        event.status === 'PUBLISHED' &&
        new Date(event.dateTime) > now
      )
      .sort((a, b) =>
        new Date(a.dateTime).getTime() -
        new Date(b.dateTime).getTime()
      );
  }

  get featuredEvent(): CsgEvent | null {
    return this.upcomingEvents[0] ?? null;
  }

  get events(): CsgEvent[] {
    return this.upcomingEvents.slice(1);
  }
}
