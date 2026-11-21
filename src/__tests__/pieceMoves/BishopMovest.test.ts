import { describe, it, expect } from "vitest";
import { useMoves } from "@/hooks/useMoves";
import { IPiece } from "@/interfaces/Piece";
import { ISquare } from "@/interfaces/Square";
import { MATCHED_PATH_HEADER } from "next/dist/lib/constants";

describe("test bishopt moves", () => {
    it("should have all diagonal squares available on an empty board", () => {
        const { possibleMoves } = useMoves({ boardPieces: new Map() });

        const bishop: IPiece = {
            code: "B",
            movementsMade: 0,
            x: 5,
            y: 4,
        };

        const upRightDiagonal: ISquare[] = [
            { x: 6, y: 5 },
            { x: 7, y: 6 },
            { x: 8, y: 7 },
        ];
        const downRightDiagonal: ISquare[] = [
            { x: 6, y: 3 },
            { x: 7, y: 2 },
            { x: 8, y: 1 },
        ];
        const upLeftDiagonal: ISquare[] = [
            { x: 4, y: 5 },
            { x: 3, y: 6 },
            { x: 2, y: 7 },
            { x: 1, y: 8 },
        ];
        const downLeftDiagonal: ISquare[] = [
            { x: 4, y: 3 },
            { x: 3, y: 2 },
            { x: 2, y: 1 },
        ];
        const expectedBishopMoves = [
            ...downLeftDiagonal,
            ...upLeftDiagonal,
            ...downRightDiagonal,
            ...upRightDiagonal,
        ];

        const bishopMoves = possibleMoves(bishop);

        expect(bishopMoves.size).toBe(13);

        expectedBishopMoves.forEach((move) => {
            expect(bishopMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should respect the board boundaries on an empty board", () => {
        const { possibleMoves } = useMoves({ boardPieces: new Map() });

        const bishop: IPiece = {
            code: "B",
            movementsMade: 0,
            x: 1,
            y: 1,
        };

        const expectedMoves: ISquare[] = [
            { x: 2, y: 2 },
            { x: 3, y: 3 },
            { x: 4, y: 4 },
            { x: 5, y: 5 },
            { x: 6, y: 6 },
            { x: 7, y: 7 },
            { x: 8, y: 8 },
        ];

        const bishopMoves = possibleMoves(bishop);

        expect(bishopMoves.size).toBe(7);
        expectedMoves.forEach((move) => {
            expect(bishopMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should not move forward when a friend piece is on the way", () => {
        const bishop: IPiece = {
            code: "B",
            movementsMade: 0,
            x: 5,
            y: 4,
        };

        const pawnOnUpRightDiagonal: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 7,
            y: 6,
        };
        const pawnOnDownRightDiagonal: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 8,
            y: 1,
        };
        const pawnOnUpLeftDiagonal: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 2,
            y: 7,
        };
        const pawnOnDownLeftDiagonal: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 4,
            y: 3,
        };

        const boardPieces: Map<string, IPiece> = new Map();
        boardPieces.set(
            `${pawnOnDownLeftDiagonal.x}${pawnOnDownLeftDiagonal.y}`,
            pawnOnDownLeftDiagonal,
        );
        boardPieces.set(
            `${pawnOnDownRightDiagonal.x}${pawnOnDownRightDiagonal.y}`,
            pawnOnDownRightDiagonal,
        );
        boardPieces.set(
            `${pawnOnUpLeftDiagonal.x}${pawnOnUpLeftDiagonal.y}`,
            pawnOnUpLeftDiagonal,
        );
        boardPieces.set(
            `${pawnOnUpRightDiagonal.x}${pawnOnUpRightDiagonal.y}`,
            pawnOnUpRightDiagonal,
        );
        boardPieces.set(`${bishop.x}${bishop.y}`, bishop);

        const { possibleMoves } = useMoves({ boardPieces });
        const bishopMoves = possibleMoves(bishop);

        const upRightDiagonal: ISquare[] = [{ x: 6, y: 5 }];
        const downRightDiagonal: ISquare[] = [
            { x: 6, y: 3 },
            { x: 7, y: 2 },
        ];
        const upLeftDiagonal: ISquare[] = [
            { x: 4, y: 5 },
            { x: 3, y: 6 },
        ];
        const downLeftDiagonal: ISquare[] = [];
        const expectedBishopMoves = [
            ...downLeftDiagonal,
            ...upLeftDiagonal,
            ...downRightDiagonal,
            ...upRightDiagonal,
        ];

        expect(bishopMoves.size).toBe(5);
        expectedBishopMoves.forEach((move) => {
            expect(bishopMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should be able to capture enemy pieces on the way", () => {
        const bishop: IPiece = {
            code: "B",
            movementsMade: 0,
            x: 5,
            y: 4,
        };

        const pawnOnUpRightDiagonal: IPiece = {
            code: "p",
            movementsMade: 0,
            x: 7,
            y: 6,
        };
        const pawnOnDownRightDiagonal: IPiece = {
            code: "p",
            movementsMade: 0,
            x: 8,
            y: 1,
        };
        const pawnOnUpLeftDiagonal: IPiece = {
            code: "p",
            movementsMade: 0,
            x: 2,
            y: 7,
        };
        const pawnOnDownLeftDiagonal: IPiece = {
            code: "p",
            movementsMade: 0,
            x: 4,
            y: 3,
        };

        const boardPieces: Map<string, IPiece> = new Map();
        boardPieces.set(
            `${pawnOnDownLeftDiagonal.x}${pawnOnDownLeftDiagonal.y}`,
            pawnOnDownLeftDiagonal,
        );
        boardPieces.set(
            `${pawnOnDownRightDiagonal.x}${pawnOnDownRightDiagonal.y}`,
            pawnOnDownRightDiagonal,
        );
        boardPieces.set(
            `${pawnOnUpLeftDiagonal.x}${pawnOnUpLeftDiagonal.y}`,
            pawnOnUpLeftDiagonal,
        );
        boardPieces.set(
            `${pawnOnUpRightDiagonal.x}${pawnOnUpRightDiagonal.y}`,
            pawnOnUpRightDiagonal,
        );
        boardPieces.set(`${bishop.x}${bishop.y}`, bishop);

        const { possibleMoves } = useMoves({ boardPieces });
        const bishopMoves = possibleMoves(bishop);

        const upRightDiagonal: ISquare[] = [
            { x: 6, y: 5 },
            { x: 7, y: 6 },
        ];
        const downRightDiagonal: ISquare[] = [
            { x: 6, y: 3 },
            { x: 7, y: 2 },
            { x: 8, y: 1 },
        ];
        const upLeftDiagonal: ISquare[] = [
            { x: 4, y: 5 },
            { x: 3, y: 6 },
            { x: 2, y: 7 },
        ];
        const downLeftDiagonal: ISquare[] = [{ x: 4, y: 3 }];
        const expectedBishopMoves = [
            ...downLeftDiagonal,
            ...upLeftDiagonal,
            ...downRightDiagonal,
            ...upRightDiagonal,
        ];

        expect(bishopMoves.size).toBe(9);
        expectedBishopMoves.forEach((move) => {
            expect(bishopMoves.get(`${move.x}${move.y}`)).toStrictEqual(move);
        });
    });

    it("should not have avaible moves when it is surrounde by friend pieces", () => {
        const bishop: IPiece = {
            code: "B",
            movementsMade: 0,
            x: 5,
            y: 4,
        };

        const pawnOnUpRightDiagonal: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 6,
            y: 5,
        };
        const pawnOnDownRightDiagonal: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 6,
            y: 3,
        };
        const pawnOnUpLeftDiagonal: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 4,
            y: 5,
        };
        const pawnOnDownLeftDiagonal: IPiece = {
            code: "P",
            movementsMade: 0,
            x: 4,
            y: 3,
        };

        const boardPieces: Map<string, IPiece> = new Map();
        boardPieces.set(
            `${pawnOnDownLeftDiagonal.x}${pawnOnDownLeftDiagonal.y}`,
            pawnOnDownLeftDiagonal,
        );
        boardPieces.set(
            `${pawnOnDownRightDiagonal.x}${pawnOnDownRightDiagonal.y}`,
            pawnOnDownRightDiagonal,
        );
        boardPieces.set(
            `${pawnOnUpLeftDiagonal.x}${pawnOnUpLeftDiagonal.y}`,
            pawnOnUpLeftDiagonal,
        );
        boardPieces.set(
            `${pawnOnUpRightDiagonal.x}${pawnOnUpRightDiagonal.y}`,
            pawnOnUpRightDiagonal,
        );
        boardPieces.set(`${bishop.x}${bishop.y}`, bishop);

        const { possibleMoves } = useMoves({ boardPieces });
        const bishopMoves = possibleMoves(bishop);

        expect(bishopMoves.size).toBe(0);
    });
});
