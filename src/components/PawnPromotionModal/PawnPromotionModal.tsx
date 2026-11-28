"use client";

import { usePiecesProvider } from "@/hooks/usePieces";
import { IPiece, PieceCodeType } from "@/interfaces/Piece";
import { pieceImage } from "@/utils/pieceImage";
import { isUpperCase } from "@/utils/verifyCase";
import Image from "next/image";
import styles from "./PawnPromotionModal.module.css";
import { ISquare } from "@/interfaces/Square";

interface IPawnPromotionModal {
    square: ISquare;
}

const getPieces = (color: "black" | "white") => {
    const blackPiecesCode: PieceCodeType[] = ["q", "r", "b", "n"];
    const whitePiecesCode: PieceCodeType[] = ["Q", "R", "B", "N"];

    if (color === "black") {
        return blackPiecesCode;
    }
    return whitePiecesCode;
};

function PawnPromotionModal({ square }: IPawnPromotionModal) {
    const { promotePawn, pieces } = usePiecesProvider();

    const piece = pieces.get(`${square.x}${square.y}`);

    if (!piece) return null;

    const isBlackPawnPromotion = piece.code === "p" && piece.y === 1;
    const isWhitePawnPromotion = piece.code === "P" && piece.y === 8;
    if (!isBlackPawnPromotion && !isWhitePawnPromotion) {
        return null;
    }
    console.log(piece);

    const piecesOptions = getPieces(
        isUpperCase(piece.code) ? "white" : "black",
    );

    return (
        <div className={styles.boxContent}>
            {piecesOptions.map((code) => (
                <button
                    className={styles.button}
                    type="button"
                    key={code}
                    onClick={() => promotePawn(piece, code)}
                >
                    <Image
                        src={pieceImage[code]}
                        alt=""
                        width={60}
                        height={60}
                        loading="eager"
                    />
                </button>
            ))}
        </div>
    );
}

export default PawnPromotionModal;
