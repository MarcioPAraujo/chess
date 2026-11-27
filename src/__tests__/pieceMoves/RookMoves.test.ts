import { describe, it, expect } from "vitest";
import { useMoves } from "@/hooks/useMoves";
import { IPiece } from "@/interfaces/Piece";

describe("rook moves", () => {
    it("should have horizontal and vertical moves on an empty board", () => {
        const rook: IPiece = {
            code: "R",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${rook.x}${rook.y}`, rook);

        const { possibleMoves } = useMoves({ boardPieces });

        const rookMoves = possibleMoves(rook);

        expect(rookMoves.size).toBe(14);

        // verify the available squares available to move forward
        for (let y = 5; y < 9; y++) {
            expect(rookMoves.get(`${5}${y}`)).toStrictEqual({
                x: 5,
                y: y,
            });
        }

        // verify the available squares available to move backwards
        for (let y = 3; y > 0; y--) {
            expect(rookMoves.get(`${5}${y}`)).toStrictEqual({
                x: 5,
                y: y,
            });
        }

        // verify the available squares available to move left
        for (let x = 4; x > 0; x--) {
            expect(rookMoves.get(`${x}${4}`)).toStrictEqual({
                x: x,
                y: 4,
            });
        }

        // verify the available squares available to move right
        for (let x = 6; x < 9; x++) {
            expect(rookMoves.get(`${x}${4}`)).toStrictEqual({
                x: x,
                y: 4,
            });
        }
    });

    it("should have 2 available direction to moves at 'a1' position on an empty board", () => {
        const rook: IPiece = {
            code: "R",
            movementsMade: 0,
            x: 1,
            y: 1,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${rook.x}${rook.y}`, rook);

        const { possibleMoves } = useMoves({ boardPieces });

        const rookMoves = possibleMoves(rook);

        expect(rookMoves.size).toBe(14);

        // verify the available squares available to move forward
        for (let y = 2; y < 9; y++) {
            expect(rookMoves.get(`${1}${y}`)).toStrictEqual({
                x: 1,
                y: y,
            });
        }

        // verify the available squares available to move right
        for (let x = 2; x < 9; x++) {
            expect(rookMoves.get(`${x}${1}`)).toStrictEqual({
                x: x,
                y: 1,
            });
        }
    });

    it("should not be able to move through a friend pieces", () => {
        const rook: IPiece = {
            code: "R",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const friendPiece: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 5,
            y: 6,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${rook.x}${rook.y}`, rook);
        boardPieces.set(`${friendPiece.x}${friendPiece.y}`, friendPiece);

        const { possibleMoves } = useMoves({ boardPieces });

        const rookMoves = possibleMoves(rook);

        expect(rookMoves.size).toBe(11);

        // verify the available squares available to move forward
        for (let y = 5; y < 6; y++) {
            expect(rookMoves.get(`${5}${y}`)).toStrictEqual({
                x: 5,
                y: y,
            });
        }
    });

    it("should be able to capture an enemy piece", () => {
        const rook: IPiece = {
            code: "R",
            movementsMade: 0,
            x: 5,
            y: 4,
        };
        const enemyPiece: IPiece = {
            code: "p",
            movementsMade: 0,
            x: 5,
            y: 6,
        };
        const boardPieces = new Map<string, IPiece>();
        boardPieces.set(`${rook.x}${rook.y}`, rook);
        boardPieces.set(`${enemyPiece.x}${enemyPiece.y}`, enemyPiece);

        const { possibleMoves } = useMoves({ boardPieces });

        const rookMoves = possibleMoves(rook);

        expect(rookMoves.size).toBe(12);

        // verify the available squares available to move forward
        for (let y = 5; y < 7; y++) {
            expect(rookMoves.get(`${5}${y}`)).toStrictEqual({
                x: 5,
                y: y,
            });
        }
    });
});
