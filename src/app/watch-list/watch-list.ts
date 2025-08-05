import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-watch-list',
  standalone: true, // Required for standalone components
  imports: [CommonModule], // <-- This is the fix
  templateUrl: './watch-list.html',
  styleUrls: ['./watch-list.css']
})
export class WatchListComponent {
  movies = [
    {
      title: 'Black Widow',
      date: 'Sep 25, 2017',
      rating: 3,
      votes: 9288,
      image: '/src/assets/download.jpg',
      description: 'Natasha Romanoff, also known as Black Widow, confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises. Pursued by...'
    },
    {
      title: 'Black Widow',
      date: 'Sep 25, 2017',
      rating: 3,
      votes: 9288,
      image: '/src/assets/download.jpg',
      description: 'Natasha Romanoff, also known as Black Widow, confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises. Pursued by...'
    },
    {
      title: 'Black Widow',
      date: 'Sep 25, 2017',
      rating: 3,
      votes: 9288,
      image: '/src/assets/download.jpg',
      description: 'Natasha Romanoff, also known as Black Widow, confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises. Pursued by...'
    },
    {
      title: 'Black Widow',
      date: 'Sep 25, 2017',
      rating: 3,
      votes: 9288,
      image: '/src/assets/download.jpg',
      description: 'Natasha Romanoff, also known as Black Widow, confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises. Pursued by...'
    },
    {
      title: 'Black Widow',
      date: 'Sep 25, 2017',
      rating: 2,
      votes: 9288,
      image: '/src/assets/download.jpg',
      description: 'Natasha Romanoff, also known as Black Widow, confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises. Pursued by...'
    }
  ];

  starsArray(): number[] {
    return Array(5);
  }
}
