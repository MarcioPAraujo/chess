import { describe, it, expect } from "vitest";
import { useMoves } from "@/hooks/useMoves";
import { IPiece } from "@/interfaces/Piece";
import { ISquare } from "@/interfaces/Square";

describe("knight moves", () => {
    it("should have all eight movements available in an empty board", () => {
        const { possibleMoves } = useMoves({ boardPieces: new Map() });

        const knight: IPiece = {
            code: "N",
            movementsMade: 0,
            x: 5,
            y: 4,
        };

        const knightMoves = possibleMoves(knight);

        const upRight: ISquare = { x: 6, y: 6 };
        const upLeft: ISquare = { x: 4, y: 6 };
        const downRight: ISquare = { x: 6, y: 2 };
        const downLeft: ISquare = { x: 4, y: 2 };

        const leftUp: ISquare = { x: 3, y: 5 };
        const leftDown: ISquare = { x: 3, y: 3 };
        const rightUp: ISquare = { x: 7, y: 5 };
        const rightDown: ISquare = { x: 7, y: 3 };

        const expectedMoves = [
            upLeft,
            upRight,
            downRight,
            downLeft,
            leftDown,
            leftUp,
            rightDown,
            rightUp,
        ];

        expect(knightMoves.size).toBe(8);

        expectedMoves.forEach((move) => {
            expect(knightMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should have 2 available moves at 'a1' position on an empty board", () => {
        const { possibleMoves } = useMoves({ boardPieces: new Map() });

        const knight: IPiece = {
            code: "N",
            movementsMade: 0,
            x: 1,
            y: 1,
        };
        const knightMoves = possibleMoves(knight);

        const upRight: ISquare = { x: 2, y: 3 };
        const rightUp: ISquare = { x: 3, y: 2 };
        const availableMoves = [upRight, rightUp];

        expect(knightMoves.size).toBe(2);

        availableMoves.forEach((move) => {
            expect(knightMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should have consider enemy pieces as possible moves and friend piece as unavailable move", () => {
        const whitePawn: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 4,
            y: 6,
        };
        const blackPawn: IPiece = {
            code: "p",
            movementsMade: 0,
            x: 6,
            y: 6,
        };
        const knight: IPiece = {
            code: "N",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const boardPieces: Map<string, IPiece> = new Map();
        boardPieces.set(`${blackPawn.x}${blackPawn.y}`, blackPawn);
        boardPieces.set(`${whitePawn.x}${whitePawn.y}`, whitePawn);
        boardPieces.set(`${knight.x}${knight.y}`, knight);

        const { possibleMoves } = useMoves({ boardPieces });
        const knightMoves = possibleMoves(knight);

        const upRight: ISquare = { x: 6, y: 6 };
        const downRight: ISquare = { x: 6, y: 2 };
        const downLeft: ISquare = { x: 4, y: 2 };

        const leftUp: ISquare = { x: 3, y: 5 };
        const leftDown: ISquare = { x: 3, y: 3 };
        const rightUp: ISquare = { x: 7, y: 5 };
        const rightDown: ISquare = { x: 7, y: 3 };

        const expectedMoves = [
            upRight,
            downRight,
            downLeft,
            leftDown,
            leftUp,
            rightDown,
            rightUp,
        ];

        expect(knightMoves.size).toBe(7);

        expectedMoves.forEach((move) => {
            expect(knightMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });

        expect(knightMoves.has("46")).toBe(false);
    });

    it("should not have avaible moves, when the destinations are filled by friend pieces", () => {
        const upRight: ISquare = { x: 6, y: 6 };
        const upLeft: ISquare = { x: 4, y: 6 };
        const downRight: ISquare = { x: 6, y: 2 };
        const downLeft: ISquare = { x: 4, y: 2 };

        const leftUp: ISquare = { x: 3, y: 5 };
        const leftDown: ISquare = { x: 3, y: 3 };
        const rightUp: ISquare = { x: 7, y: 5 };
        const rightDown: ISquare = { x: 7, y: 3 };

        const ocupiedPositions = [
            upLeft,
            upRight,
            downRight,
            downLeft,
            leftDown,
            leftUp,
            rightDown,
            rightUp,
        ];

        const boardPieces: Map<string, IPiece> = new Map();
        ocupiedPositions.forEach((position) => {
            const piece: IPiece = {
                code: "P",
                movementsMade: 0,
                x: position.x,
                y: position.y,
            };
            boardPieces.set(`${position.x}${position.y}`, piece);
        });

        const { possibleMoves } = useMoves({ boardPieces });
        const knight: IPiece = {
            code: "N",
            movementsMade: 0,
            x: 5,
            y: 4,
        };

        const knightMoves = possibleMoves(knight);

        expect(knightMoves.size).toBe(0);
    });
});
