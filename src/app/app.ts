import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FirstModule} from './first-module/first-module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FirstModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('first-project');
}
