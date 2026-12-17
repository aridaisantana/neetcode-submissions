class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const seenRows = new Map();
        const seenCols = new Map();
        const seenDiagonals = new Map();

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] === ".") {
                    continue;
                }

                const squareKey = `${Math.floor(r / 3)},${Math.floor(c / 3)}`;

                if (
                    (seenRows.get(r) && seenRows.get(r).has(board[r][c])) ||
                    (seenCols.get(c) && seenCols.get(c).has(board[r][c])) ||
                    (seenDiagonals.get(squareKey) && seenDiagonals.get(squareKey).has(board[r][c]))
                ) {
                    return false;
                }

                if (!seenRows.has(r)) seenRows.set(r, new Set());
                if (!seenCols.has(c)) seenCols.set(c, new Set());
                if (!seenDiagonals.has(squareKey)) seenDiagonals.set(squareKey, new Set());

                seenRows.get(r).add(board[r][c]);
                seenCols.get(c).add(board[r][c]);
                seenDiagonals.get(squareKey).add(board[r][c]);
            }
        }
        return true;
    }
}
