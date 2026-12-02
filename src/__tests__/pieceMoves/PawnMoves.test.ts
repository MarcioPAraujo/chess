import { describe, it, expect } from "vitest";
import { useMoves } from "@/hooks/useMoves";
import { IPiece } from "@/interfaces/Piece";
import { ISquare } from "@/interfaces/Square";

describe("pawn moves", () => {
    it("should move one square forward if the square is empty, and already moved", () => {
        const pawn: IPiece = {
            code: "P",
            movementsMade: 1,
            x: 5,
            y: 4,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${pawn.x}${pawn.y}`, pawn);

        const { possibleMoves } = useMoves({ boardPieces });

        const pawnMoves = possibleMoves(pawn);

        const expectedMove: ISquare = { x: 5, y: 5 };

        expect(pawnMoves.size).toBe(1);
        expect(
            pawnMoves.get(`${expectedMove.x}${expectedMove.y}`),
        ).toStrictEqual(expectedMove);
    });
    it("should move two squares forward if the square is empty, and not moved yet", () => {
        const pawn: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${pawn.x}${pawn.y}`, pawn);

        const { possibleMoves } = useMoves({ boardPieces });

        const pawnMoves = possibleMoves(pawn);

        const expectedMove1: ISquare = { x: 5, y: 5 };
        const expectedMove2: ISquare = { x: 5, y: 6 };

        expect(pawnMoves.size).toBe(2);
        expect(
            pawnMoves.get(`${expectedMove1.x}${expectedMove1.y}`),
        ).toStrictEqual(expectedMove1);
        expect(
            pawnMoves.get(`${expectedMove2.x}${expectedMove2.y}`),
        ).toStrictEqual(expectedMove2);
    });
    it("should not move forward if the square is occupied", () => {
        const pawn: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const blockingPiece: IPiece = {
            code: "N",
            movementsMade: 0,
            x: 5,
            y: 5,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${pawn.x}${pawn.y}`, pawn);
        boardPieces.set(`${blockingPiece.x}${blockingPiece.y}`, blockingPiece);

        const { possibleMoves } = useMoves({ boardPieces });

        const pawnMoves = possibleMoves(pawn);

        expect(pawnMoves.size).toBe(0);
    });
    it("should be able to capture an enemy piece diagonally", () => {
        const pawn: IPiece = {
            code: "P",
            movementsMade: 1,
            x: 5,
            y: 4,
        };
        const rightDiagonalEnemyPiece: IPiece = {
            code: "n",
            movementsMade: 0,
            x: 6,
            y: 5,
        };
        const leftDiagonalEnemyPiece: IPiece = {
            code: "b",
            movementsMade: 0,
            x: 4,
            y: 5,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${pawn.x}${pawn.y}`, pawn);
        boardPieces.set(
            `${rightDiagonalEnemyPiece.x}${rightDiagonalEnemyPiece.y}`,
            rightDiagonalEnemyPiece,
        );
        boardPieces.set(
            `${leftDiagonalEnemyPiece.x}${leftDiagonalEnemyPiece.y}`,
            leftDiagonalEnemyPiece,
        );

        const { possibleMoves } = useMoves({ boardPieces });

        const pawnMoves = possibleMoves(pawn);

        const expectedDiagonalMove1: ISquare = { x: 6, y: 5 };
        const expectedDiagonalMove2: ISquare = { x: 4, y: 5 };
        const expectedForwardMove: ISquare = { x: 5, y: 5 };

        expect(pawnMoves.size).toBe(3);

        const expectedMoves = [
            expectedDiagonalMove1,
            expectedDiagonalMove2,
            expectedForwardMove,
        ];

        expectedMoves.forEach((move) => {
            expect(pawnMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });
});
