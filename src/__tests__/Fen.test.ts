import { it, describe, expect } from "vitest";
import { convertFenInPieces } from "@/utils/FEN";

describe("convert fen in pieces", () => {
    it("should have 10 pieces on board", () => {
        const fen = "r1bqk1n1/8/8/8/8/8/8/R2QK1NR w KQkq - - -";
        const resultedFen = convertFenInPieces(fen);

        expect(resultedFen.size).toBe(10);
    });
});
