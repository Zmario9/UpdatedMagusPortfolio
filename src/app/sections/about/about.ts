import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly paragraphs: readonly string[] = [
    'Soy un desarrollador web, me gusta mucho el diseño y la programación. Me encanta trabajar en equipo y aprender de los demás.',
    'Comencé aprendiendo lo básico sobre fundamentos de la programación para tener una idea clara de cómo confeccionar mi código a través de cualquier lenguaje, y actualmente aprendo y mejoro mis conocimientos sobre desarrollo Front-End y Back-End.',
    'He hecho varios proyectos confeccionando páginas web atractivas para el público, pensando siempre en la mantenibilidad y el diseño dinámico adaptable a cualquier dispositivo, aunque también quiero aprender a desarrollar videojuegos.',
  ];
}