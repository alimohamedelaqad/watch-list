import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WatchListComponent } from './watch-list/watch-list' ; // ✅ Import your component

@Component({
  selector: 'app-root',
  standalone: true, // This should already be implied
  imports: [RouterOutlet, WatchListComponent], // ✅ Add it here
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('watch-list-app');
}
