import { useMoves } from "@/hooks/useMoves";
import { IPiece } from "@/interfaces/Piece";
import { ISquare } from "@/interfaces/Square";
import { describe, it, expect } from "vitest";

describe("king moves", () => {
    it("should have all eight movements available in an empty board", () => {
        const { possibleMoves } = useMoves({ boardPieces: new Map() });

        const king: IPiece = {
            code: "K",
            movementsMade: 0,
            x: 5,
            y: 4,
        };

        const kingMoves = possibleMoves(king);

        const up: ISquare = { x: 5, y: 5 };
        const down: ISquare = { x: 5, y: 3 };
        const left: ISquare = { x: 4, y: 4 };
        const right: ISquare = { x: 6, y: 4 };

        const upRight: ISquare = { x: 6, y: 5 };
        const upLeft: ISquare = { x: 4, y: 5 };
        const downRight: ISquare = { x: 6, y: 3 };
        const downLeft: ISquare = { x: 4, y: 3 };

        const expectedMoves = [
            up,
            down,
            left,
            right,
            upLeft,
            upRight,
            downLeft,
            downRight,
        ];

        expect(kingMoves.size).toBe(8);

        expectedMoves.forEach((move) => {
            expect(kingMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should have 3 available moves at 'a1' position on an empty board", () => {
        const { possibleMoves } = useMoves({ boardPieces: new Map() });

        const king: IPiece = {
            code: "K",
            movementsMade: 0,
            x: 1,
            y: 1,
        };
        const kingMoves = possibleMoves(king);

        const up: ISquare = { x: 1, y: 2 };
        const right: ISquare = { x: 2, y: 1 };
        const upRight: ISquare = { x: 2, y: 2 };

        const availableMoves = [up, right, upRight];

        expect(kingMoves.size).toBe(3);

        availableMoves.forEach((move) => {
            expect(kingMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should be able to move to a square with an enemy piece", () => {
        const enemyPiece: IPiece = {
            code: "p",
            movementsMade: 0,
            x: 5,
            y: 5,
        };
        const king: IPiece = {
            code: "K",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${enemyPiece.x}${enemyPiece.y}`, enemyPiece);
        boardPieces.set(`${king.x}${king.y}`, king);

        const { possibleMoves } = useMoves({ boardPieces });
        const kingMoves = possibleMoves(king);

        // left and right moves are not valid because they are blocked by the enemy piece, but the king can capture it by moving up

        const up: ISquare = { x: 5, y: 5 };
        const down: ISquare = { x: 5, y: 3 };

        const upRight: ISquare = { x: 6, y: 5 };
        const upLeft: ISquare = { x: 4, y: 5 };
        const downRight: ISquare = { x: 6, y: 3 };
        const downLeft: ISquare = { x: 4, y: 3 };

        const expectedMoves = [up, down, upLeft, upRight, downLeft, downRight];

        expect(kingMoves.size).toBe(6);

        expectedMoves.forEach((move) => {
            expect(kingMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should not be able to move to a square with a friendly piece", () => {
        const friendlyPiece: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 5,
            y: 5,
        };
        const king: IPiece = {
            code: "K",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${friendlyPiece.x}${friendlyPiece.y}`, friendlyPiece);
        boardPieces.set(`${king.x}${king.y}`, king);

        const { possibleMoves } = useMoves({ boardPieces });
        const kingMoves = possibleMoves(king);

        const down: ISquare = { x: 5, y: 3 };
        const left: ISquare = { x: 4, y: 4 };
        const right: ISquare = { x: 6, y: 4 };
        const upRight: ISquare = { x: 6, y: 5 };

        const upLeft: ISquare = { x: 4, y: 5 };
        const downRight: ISquare = { x: 6, y: 3 };
        const downLeft: ISquare = { x: 4, y: 3 };

        const expectedMoves = [
            down,
            left,
            right,
            upLeft,
            upRight,
            downLeft,
            downRight,
        ];

        expect(kingMoves.size).toBe(7);

        expectedMoves.forEach((move) => {
            expect(kingMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should not be able to capture a enemy piece that is protcted by another enemy piece", () => {
        const enemyPawn: IPiece = {
            code: "p",
            movementsMade: 0,
            x: 5,
            y: 5,
        };
        const enemyRook: IPiece = {
            code: "r",
            movementsMade: 0,
            x: 5,
            y: 6,
        };
        const king: IPiece = {
            code: "K",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${enemyPawn.x}${enemyPawn.y}`, enemyPawn);
        boardPieces.set(`${enemyRook.x}${enemyRook.y}`, enemyRook);
        boardPieces.set(`${king.x}${king.y}`, king);

        const { possibleMoves } = useMoves({ boardPieces });
        const kingMoves = possibleMoves(king);

        const upLeft: ISquare = { x: 4, y: 5 };
        const upRight: ISquare = { x: 6, y: 5 };

        const down: ISquare = { x: 5, y: 3 };
        const downRight: ISquare = { x: 6, y: 3 };
        const downLeft: ISquare = { x: 4, y: 3 };

        const expectedMoves = [down, upLeft, upRight, downLeft, downRight];

        expect(kingMoves.size).toBe(5);

        expectedMoves.forEach((move) => {
            expect(kingMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });
});
