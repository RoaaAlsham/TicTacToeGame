import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  // 1. Game State Variables
  board: string[] = Array(9).fill(''); // An array of 9 empty strings representing the slots
  xIsNext: boolean = true;             // Tracks player turn: true for 'X', false for 'O'
  winner: string | null = null;        // Stores 'X', 'O', or null if no winner yet
  isDraw: boolean = false;             // Tracks if the game ended in a tie

  // 2. Action: When a player clicks a square
  makeMove(index: number): void {
    // If the square is already taken or the game is over, do nothing
    if (this.board[index] || this.winner) {
      return;
    }

    // Assign 'X' or 'O' based on whose turn it is
    this.board[index] = this.xIsNext ? 'X' : 'O';
    
    // Switch turns for the next click
    this.xIsNext = !this.xIsNext;

    // Check if this move won or tied the game
    this.checkWinner();
  }

  // 3. Logic: Check for a winner or a draw
  checkWinner(): void {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6]             // Diagonals
    ];

    for (const line of lines) {
      const [a, b, c] = line;
      if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
        this.winner = this.board[a];
        return;
      }
    }

    // If there's no winner and no empty spaces left, it's a draw
    if (!this.board.includes('')) {
      this.isDraw = true;
    }
  }

  // 4. Action: Reset everything back to the beginning
  resetGame(): void {
    this.board = Array(9).fill('');
    this.xIsNext = true;
    this.winner = null;
    this.isDraw = false;
  }
}