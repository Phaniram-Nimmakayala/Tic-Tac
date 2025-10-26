const board = document.getElementById('board');
        const cells = document.querySelectorAll('.cell');
        const resultDiv = document.getElementById('result');
        const resetButton = document.getElementById('reset');
        const winningLine = document.getElementById('winningLine');
        const xScoreSpan = document.getElementById('xScore');
        const oScoreSpan = document.getElementById('oScore');

        let currentPlayer = 'X';
        let gameActive = true;
        let gameState = ['', '', '', '', '', '', '', '', ''];
        let xScore = 0;
        let oScore = 0;

        const winningConditions = [
            [0, 1, 2],
            [3, 4, 5], 
            [6, 7, 8], 
            [0, 3, 6], 
            [1, 4, 7], 
            [2, 5, 8],
            [0, 4, 8], 
            [2, 4, 6]  
        ];

        function handleCellClick(event) {
            const clickedCell = event.target;
            const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

            if (gameState[clickedCellIndex] !== '' || !gameActive) {
                return;
            }

            gameState[clickedCellIndex] = currentPlayer;
            clickedCell.textContent = currentPlayer;
            clickedCell.classList.add('taken');

            checkResult();
        }

        function checkResult() {
            let roundWon = false;
            let winningIndices = [];

            for (let i = 0; i < winningConditions.length; i++) {
                const winCondition = winningConditions[i];
                let a = gameState[winCondition[0]];
                let b = gameState[winCondition[1]];
                let c = gameState[winCondition[2]];
                if (a === '' || b === '' || c === '') {
                    continue;
                }
                if (a === b && b === c) {
                    roundWon = true;
                    winningIndices = winCondition;
                    break;
                }
            }

            if (roundWon) {
                resultDiv.textContent = `Player ${currentPlayer} wins!`;
                gameActive = false;
                drawWinningLine(winningIndices);
                updateScore(currentPlayer);
                return;
            }

            let roundDraw = !gameState.includes('');
            if (roundDraw) {
                resultDiv.textContent = 'It\'s a draw!';
                gameActive = false;
                return;
            }

            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            resultDiv.textContent = `Player ${currentPlayer}'s turn`;
        }

        function drawWinningLine(indices) {
            const boardRect = board.getBoundingClientRect();
            const cellSize = 80;
            const gap = 10; 
            const lineWidth = 5; 

            const firstCell = cells[indices[0]].getBoundingClientRect();
            const lastCell = cells[indices[indices.length - 1]].getBoundingClientRect();

            let left, top, width, height, transform;

            if (indices[0] === 0 && indices[1] === 1 && indices[2] === 2) { // Top horizontal
                left = firstCell.left - boardRect.left;
                top = firstCell.top + cellSize / 2 - lineWidth / 2 - boardRect.top;
                width = (lastCell.right - firstCell.left);
                height = lineWidth;
                transform = 'none';
            } else if (indices[0] === 3 && indices[1] === 4 && indices[2] === 5) { // Middle horizontal
                left = firstCell.left - boardRect.left;
                top = firstCell.top + cellSize / 2 - lineWidth / 2 - boardRect.top;
                width = (lastCell.right - firstCell.left);
                height = lineWidth;
                transform = 'none';
            } else if (indices[0] === 6 && indices[1] === 7 && indices[2] === 8) { 
                left = firstCell.left - boardRect.left;
                top = firstCell.top + cellSize / 2 - lineWidth / 2 - boardRect.top;
                width = (lastCell.right - firstCell.left);
                height = lineWidth;
                transform = 'none';
            } else if (indices[0] === 0 && indices[1] === 3 && indices[2] === 6) { 
                left = firstCell.left + cellSize / 2 - lineWidth / 2 - boardRect.left;
                top = firstCell.top - boardRect.top;
                width = lineWidth;
                height = (lastCell.bottom - firstCell.top);
                transform = 'none';
            } else if (indices[0] === 1 && indices[1] === 4 && indices[2] === 7) { 
                left = firstCell.left + cellSize / 2 - lineWidth / 2 - boardRect.left;
                top = firstCell.top - boardRect.top;
                width = lineWidth;
                height = (lastCell.bottom - firstCell.top);
                transform = 'none';
            } else if (indices[0] === 2 && indices[1] === 5 && indices[2] === 8) { 
                left = firstCell.left + cellSize / 2 - lineWidth / 2 - boardRect.left;
                top = firstCell.top - boardRect.top;
                width = lineWidth;
                height = (lastCell.bottom - firstCell.top);
                transform = 'none';
            } else if (indices[0] === 0 && indices[1] === 4 && indices[2] === 8) { 
                left = firstCell.left - boardRect.left;
                top = firstCell.top - boardRect.top;
                width = (lastCell.right - firstCell.left);
                height = (lastCell.bottom - firstCell.top);
                transform = 'none';
            } else if (indices[0] === 2 && indices[1] === 4 && indices[2] === 6) { 
                left = lastCell.left - boardRect.left;
                top = firstCell.top - boardRect.top;
                width = (firstCell.right - lastCell.left);
                height = (lastCell.bottom - firstCell.top);
                transform = 'rotate(90deg)';
            }

            winningLine.style.left = `${left}px`;
            winningLine.style.top = `${top}px`;
            winningLine.style.width = `${width}px`;
            winningLine.style.height = `${height}px`;
            winningLine.style.transform = transform;
            winningLine.style.opacity = '1';
        }

        function updateScore(winner) {
            if (winner === 'X') {
                xScore++;
                xScoreSpan.textContent = xScore;
            } else {
                oScore++;
                oScoreSpan.textContent = oScore;
            }
        }

        function resetGame() {
            currentPlayer = 'X';
            gameActive = true;
            gameState = ['', '', '', '', '', '', '', '', ''];
            resultDiv.textContent = `Player ${currentPlayer}'s turn`;
            cells.forEach(cell => {
                cell.textContent = '';
                cell.classList.remove('taken');
            });
            winningLine.style.opacity = '0';
        }

        cells.forEach(cell => cell.addEventListener('click', handleCellClick));
        resetButton.addEventListener('click', resetGame);