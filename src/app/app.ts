import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './components/hero/hero';
import { Features } from './components/features/features';
import { Jumbotron } from './components/jumbotron/jumbotron';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Hero,Features,Jumbotron,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular20-technova');
}
