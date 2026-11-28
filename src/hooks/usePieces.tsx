/* eslint-disable react-hooks/exhaustive-deps */
import { IPiece, PieceCodeType } from "@/interfaces/Piece";
import { ISquare } from "@/interfaces/Square";
import {
    convertFenInPieces,
    convertPiecesInFen,
    DEFAULT_FEN,
} from "@/utils/FEN";
import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { useBoard } from "./useBoard";
import { isUpperCase } from "@/utils/verifyCase";
import { ICastling } from "@/interfaces/Castling";

export type TurnType = "w" | "b";

interface IChildrenProps {
    children: ReactNode;
}

interface IBoardStatus {
    fen: string;
    pieces: Map<string, IPiece>;
    movePiece: (piece: IPiece, newSquare: ISquare) => void;
    promotePawn: (pawn: IPiece, newPieceCoed: PieceCodeType) => void;
    turn: TurnType;
}

const PieceContext = createContext<IBoardStatus | undefined>(undefined);

const DEFAULT_CASTLING: ICastling = {
    K: true,
    Q: true,
    k: true,
    q: true,
};

export const PiecesProvider: React.FC<IChildrenProps> = ({ children }) => {
    const { boardSquares } = useBoard();
    const [fen, setFen] = useState<string>(DEFAULT_FEN);
    const [pieces, setPieces] = useState<Map<string, IPiece>>(
        convertFenInPieces(DEFAULT_FEN),
    );
    // Counts moves since the last pawn advance or capture.
    const [halfmoveClock, setHalfmoveClock] = useState<number>(0);
    const [turn, setTurn] = useState<TurnType>("w");
    const [castling, setCastling] = useState<ICastling>(DEFAULT_CASTLING);

    const updateCastlingRights = (castlingFen: string) => {
        const castlingRights = Object.keys(castling).reduce(
            (acc: ICastling, key) => {
                acc[key as keyof ICastling] = castlingFen.includes(key);
                return acc;
            },
            { ...DEFAULT_CASTLING },
        );
        setCastling(castlingRights);
    };

    const promotePawn = (pawn: IPiece, newPieceCode: PieceCodeType) => {
        const boardPiecesCopy = new Map(pieces);

        const newPiece: IPiece = {
            ...pawn,
            code: newPieceCode,
        };

        boardPiecesCopy.delete(`${pawn.x}${pawn.y}`);
        boardPiecesCopy.set(`${newPiece.x}${newPiece.y}`, newPiece);
        setPieces(boardPiecesCopy);
        // updates turn after a pawn promotion
        setTurn(turn === "b" ? "w" : "b");
    };

    const movePiece = (piece: IPiece, newSquare: ISquare) => {
        const isWhitePiece = isUpperCase(piece.code);
        const piecesCopy = new Map(pieces);

        // capture verification
        const hasPieceInTheNewSquare = piecesCopy.get(
            `${newSquare.x}${newSquare.y}`,
        );
        if (hasPieceInTheNewSquare) {
            piecesCopy.delete(`${newSquare.x}${newSquare.y}`);
        }

        // halfmove clock rule verification
        let halfmove = halfmoveClock;
        if (piece.code.toLowerCase() === "p") {
            halfmove++;
            setHalfmoveClock(halfmove);
        }

        // updates the position of the moved piece
        const newPosition: IPiece = {
            ...piece,
            movementsMade: piece.movementsMade + 1,
            x: newSquare.x,
            y: newSquare.y,
        };
        piecesCopy.delete(`${piece.x}${piece.y}`);
        piecesCopy.set(`${newPosition.x}${newPosition.y}`, newPosition);

        // fen update
        const newFen = convertPiecesInFen({
            pieces: piecesCopy,
            boardSquares,
            halfmoveCLock: halfmove,
            pieceMoved: piece,
            castlingRights: castling,
        });

        // catling rughts check
        const newCastlingRights = newFen.split(" ")[2];
        const oldCastlingRights = fen.split(" ")[2];

        if (newCastlingRights !== oldCastlingRights) {
            updateCastlingRights(newCastlingRights);
        }

        setFen(newFen);
        setPieces(piecesCopy);
        const isBlackPawnPromotion =
            newPosition.code === "p" && newPosition.y === 1;
        const isWhitePawnPromotion =
            newPosition.code === "P" && newPosition.y === 8;
        // the turn cannot be chnaged before the pawn promotion
        if (isBlackPawnPromotion || isWhitePawnPromotion) return;
        setTurn(isWhitePiece ? "b" : "w");

        // TODO: verify here is the movement made put the enemy king in check
    };

    const board: IBoardStatus = useMemo(() => {
        return {
            fen,
            pieces,
            turn,
            movePiece,
            promotePawn,
        };
    }, [fen, pieces, turn]);

    return (
        <PieceContext.Provider value={board}>{children}</PieceContext.Provider>
    );
};

export const usePiecesProvider = (): IBoardStatus => {
    const context = useContext(PieceContext);
    if (!context) {
        throw new Error(
            "the piece context must be used within a piece provider",
        );
    }
    return context;
};
