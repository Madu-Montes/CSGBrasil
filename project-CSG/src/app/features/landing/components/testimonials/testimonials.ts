import { Component } from '@angular/core';

interface Testimonial {
  name: string;
  role: string;
  text: string;
  image: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class Testimonials {
  testimonials: Testimonial[] = [
    {
      name: 'Lyandra F.',
      role: 'Membro da comunidade',
      text: 'Foi uma das melhores experiências de aprendizado que tive a oportunidade de ter, e é como se um leque abrisse e você tivesse a visão de quão grande a área de cyber é, as aulas são robustas e o auxílio que elas dão para você é ótimo, realmente um espaço seguro para aprender.',
      image: 'assets/images/testimonials/lyandra.jpg'
    },
    {
      name: 'Carla S.',
      role: 'Membro da comunidade',
      text: 'Conheci a comunidade Cyber Security Girls em 2023, num momento crucial da minha transição de carreira. Em 2024, tive a incrível oportunidade de participar da mentoria, onde encontrei um acolhimento genuíno e adquiri conhecimentos fundamentais.',
      image: 'assets/images/testimonials/carla.jpg'
    },
    {
      name: 'Gabriela F.',
      role: 'Membro da comunidade',
      text: 'Participar de uma comunidade que apoia mulheres na cibersegurança mudou minha carreira. As trocas e mentorias me deram confiança para migrar de área e criar uma área de segurança na empresa onde atuava. Esse espaço seguro me manteve atualizada e mostrou como, juntas, podemos causar um grande impacto no setor.',
      image: 'assets/images/testimonials/gabriela.jpg'
    }
  ];
}
