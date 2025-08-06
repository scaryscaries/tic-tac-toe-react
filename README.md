# Tic Tac Toe React

This is a simple two-player Tic Tac Toe game built with React. The game allows two players to take turns placing their marks (X and O) on a 3x3 grid. The first player to align three of their marks horizontally, vertically, or diagonally wins the game.

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   ```

2. **Navigate to the project directory:**
   ```
   cd tic-tac-toe-react
   ```

3. **Install the dependencies:**
   ```
   npm install
   ```

4. **Run the application:**
   ```
   npm start
   ```

   This will start the development server and open the application in your default web browser.

## Game Rules

- Players take turns to place their marks (X or O) in the empty squares of the grid.
- The first player to align three of their marks in a row (horizontally, vertically, or diagonally) wins the game.
- If all squares are filled and no player has aligned three marks, the game ends in a draw.

## Components

- **Board**: Renders the Tic Tac Toe grid and handles square clicks.
- **Square**: Represents an individual square on the board.
- **Game**: Manages the game state, including the current player's turn and the history of moves.

## Technologies Used

- React
- TypeScript

## License

This project is licensed under the MIT License.