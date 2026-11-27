import { expect, describe, it } from "vitest";
import { useMoves } from "@/hooks/useMoves";
import { IPiece } from "@/interfaces/Piece";

describe("queen moves", () => {
    it("should have horizontal, vertical and diagonal moves on an empty board", () => {
        const queen: IPiece = {
            code: "Q",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const boardPieces = new Map<string, any>();
        boardPieces.set(`${queen.x}${queen.y}`, queen);

        const { possibleMoves } = useMoves({ boardPieces });

        const queenMoves = possibleMoves(queen);

        expect(queenMoves.size).toBe(27);

        // verify the available squares available to move forward
        for (let y = 5; y < 9; y++) {
            expect(queenMoves.get(`${5}${y}`)).toStrictEqual({
                x: 5,
                y: y,
            });
        }

        // verify the available squares available to move backwards
        for (let y = 3; y > 0; y--) {
            expect(queenMoves.get(`${5}${y}`)).toStrictEqual({
                x: 5,
                y: y,
            });
        }

        // verify the available squares available to move left
        for (let x = 4; x > 0; x--) {
            expect(queenMoves.get(`${x}${4}`)).toStrictEqual({
                x: x,
                y: 4,
            });
        }

        // verify the available squares available to move right
        for (let x = 6; x < 9; x++) {
            expect(queenMoves.get(`${x}${4}`)).toStrictEqual({
                x: x,
                y: 4,
            });
        }

        // verify the available squares available to move diagonally up-right
        let y = 5;
        for (let x = 6; x < 9; x++) {
            expect(queenMoves.get(`${x}${y}`)).toStrictEqual({
                x: x,
                y: y,
            });
            y++;
        }

        // verify the available squares available to move diagonally up-left
        y = 5;
        for (let x = 4; x > 0; x--) {
            expect(queenMoves.get(`${x}${y}`)).toStrictEqual({
                x: x,
                y: y,
            });
            y++;
        }

        // verify the available squares available to move diagonally down-right
        y = 3;
        for (let x = 6; x < 9; x++) {
            expect(queenMoves.get(`${x}${y}`)).toStrictEqual({
                x: x,
                y: y,
            });
            y--;
        }

        // verify the available squares available to move diagonally down-left
        y = 3;
        //last x available value at is 1, so we need to check for x > 1
        for (let x = 4; x > 1; x--) {
            expect(queenMoves.get(`${x}${y}`)).toStrictEqual({
                x: x,
                y: y,
            });
            y--;
        }
    });

    it("should have 3 available direction to moves at 'a1' position on an empty board", () => {
        const queen: IPiece = {
            code: "Q",
            movementsMade: 0,
            x: 1,
            y: 1,
        };
        const boardPieces = new Map<string, any>();
        boardPieces.set(`${queen.x}${queen.y}`, queen);

        const { possibleMoves } = useMoves({ boardPieces });

        const queenMoves = possibleMoves(queen);

        expect(queenMoves.size).toBe(21);
    });

    it("should have consider enemy pieces as possible moves and friend piece as unavailable move", () => {
        const whitePawn: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 4,
            y: 5,
        };
        const blackPawn: IPiece = {
            code: "p",
            movementsMade: 0,
            x: 6,
            y: 5,
        };
        const queen: IPiece = {
            code: "Q",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const boardPieces = new Map<string, any>();
        boardPieces.set(`${blackPawn.x}${blackPawn.y}`, blackPawn);
        boardPieces.set(`${whitePawn.x}${whitePawn.y}`, whitePawn);
        boardPieces.set(`${queen.x}${queen.y}`, queen);

        const { possibleMoves } = useMoves({ boardPieces });

        const queenMoves = possibleMoves(queen);

        expect(queenMoves.size).toBe(21);

        // verify the available squares available to move up-right diagonal
        // the black pawn is an enemy piece, so the queen should be able to move to that square
        expect(queenMoves.get(`${6}${5}`)).toStrictEqual({
            x: 6,
            y: 5,
        });

        // verify the available squares available to move up-left diagonal
        // the white pawn is a friend piece, so the queen should not be able to move to that square
        expect(queenMoves.get(`${4}${5}`)).toBeUndefined();
    });
});
