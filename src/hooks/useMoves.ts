import { IPiece, isPieceCodeValid } from "@/interfaces/Piece";
import { ISquare } from "@/interfaces/Square";
import { isUpperCase } from "@/utils/verifyCase";

interface IPossibleMovesArg {
    boardPieces: Map<string, IPiece>;
}

interface IMoveFunction {
    piece: IPiece;
    otherPieces: Map<string, IPiece>;
    includeProtectionMoves?: boolean;
}

interface ILineMovesArgs extends IMoveFunction {
    x?: number;
    y?: number;
}

interface IAttackingPieces {
    piece: IPiece;
    moves: Map<string, ISquare>;
}

/**
 *
 * @param piece piece being moved
 * @param rows number of rows to move (y axis), positive means forward and negative backwards
 * @param columns number of columns moved (x axis), positve means move to right, and negative moves to left
 * @returns the new position
 */

const newPlace = (
    piece: IPiece,
    rows: number = 0,
    columns: number = 0,
): ISquare => {
    const isWhite = isUpperCase(piece.code);
    if (isWhite) {
        return {
            y: piece.y + rows,
            x: piece.x + columns,
        };
    }
    // because black the board is mirrored, the moves are opossite to the white
    return {
        y: piece.y + rows * -1,
        x: piece.x + columns * -1,
    };
};

const outOfRange = (coordinate: number): boolean => {
    return coordinate > 8 || coordinate < 1;
};
const isEnemyPiece = (
    movedPiece: IPiece,
    otherPiece: IPiece | undefined,
): boolean => {
    if (!otherPiece) return false;
    return isUpperCase(movedPiece.code) !== isUpperCase(otherPiece.code);
};

const pawn = ({
    otherPieces,
    piece,
    includeProtectionMoves,
}: IMoveFunction): Map<string, ISquare> => {
    const moves: Map<string, ISquare> = new Map<string, ISquare>();

    const oneMoveForward = newPlace(piece, 1);
    const oneFoward = otherPieces.get(`${oneMoveForward.x}${oneMoveForward.y}`);
    if (!oneFoward) {
        moves.set(`${oneMoveForward.x}${oneMoveForward.y}`, oneMoveForward);
    }

    if (piece.movementsMade === 0 && !oneFoward) {
        const forward = newPlace(piece, 2);
        const twoForward = otherPieces.get(`${forward.x}${forward.y}`);
        if (!twoForward) {
            moves.set(`${forward.x}${forward.y}`, forward);
        }
    }

    const left = newPlace(piece, 1, -1);
    const leftTakePiece = otherPieces.get(`${left.x}${left.y}`);
    const hasLeftTake = left.x >= 1 && leftTakePiece !== undefined;
    if (hasLeftTake && isEnemyPiece(piece, leftTakePiece)) {
        const leftTakeMove: ISquare = {
            x: leftTakePiece.x,
            y: leftTakePiece.y,
        };
        moves.set(`${leftTakeMove.x}${leftTakeMove.y}`, leftTakeMove);
    }

    const right = newPlace(piece, 1, 1);
    const rightTakePiece = otherPieces.get(`${right.x}${right.y}`);
    const hasRightTake = right.y <= 8 && rightTakePiece !== undefined;
    if (hasRightTake && isEnemyPiece(piece, rightTakePiece)) {
        const rightTakeMove: ISquare = {
            x: rightTakePiece.x,
            y: rightTakePiece.y,
        };
        moves.set(`${rightTakeMove.x}${rightTakeMove.y}`, rightTakeMove);
    }
    if (includeProtectionMoves) {
        if (left.x >= 1) {
            moves.set(`${left.x}${left.y}`, left);
        }
        if (right.y <= 8) {
            moves.set(`${right.x}${right.y}`, right);
        }
    }
    return moves;
};

const knight = ({
    otherPieces,
    piece,
    includeProtectionMoves,
}: IMoveFunction): Map<string, ISquare> => {
    const upRight = newPlace(piece, 2, 1);
    const downRight = newPlace(piece, -2, 1);
    const rightUp = newPlace(piece, 1, 2);
    const rightDown = newPlace(piece, -1, 2);

    const upLeft = newPlace(piece, 2, -1);
    const downLeft = newPlace(piece, -2, -1);
    const leftUp = newPlace(piece, 1, -2);
    const leftDown = newPlace(piece, -1, -2);

    const moves = [
        upLeft,
        upRight,
        downLeft,
        downRight,
        leftDown,
        leftUp,
        rightUp,
        rightDown,
    ];

    const mapMoves: Map<string, ISquare> = new Map();

    moves.forEach((move) => {
        const moveCoor = `${move.x}${move.y}`;
        const hasPieceInMove = otherPieces.get(moveCoor);

        if (
            hasPieceInMove &&
            !isEnemyPiece(piece, hasPieceInMove) &&
            !includeProtectionMoves
        ) {
            return;
        }
        if (!outOfRange(move.x) && !outOfRange(move.y)) {
            mapMoves.set(moveCoor, move);
        }
    });
    return mapMoves;
};

/**
 *
 * @param piece piece being moved
 * @param otherPieces other pieces on the board
 * @param x the direction of the move in x axis (horizontal), +1 means right and -1 left
 * @param y the direction of teh move in y axis (vertical), +1 means forward and -1 backwards
 * @returns
 */
const lineMoves = ({
    piece,
    otherPieces,
    x = 0,
    y = 0,
    includeProtectionMoves,
}: ILineMovesArgs): Map<string, ISquare> => {
    if (x < -1 || x > 1) {
        throw new Error("The x coordinate must be -1, 0 or 1");
    }
    if (y < -1 || y > 1) {
        throw new Error("The y coordinate must be -1, 0 or 1");
    }

    const moves: Map<string, ISquare> = new Map();
    let xAxis = x;
    let yAxis = y;
    let move = newPlace(piece, yAxis, xAxis);
    let pieceOnWay = otherPieces.get(`${move.x}${move.y}`);
    // verify the available squares to move forward
    if (isEnemyPiece(piece, pieceOnWay) || includeProtectionMoves) {
        moves.set(`${move.x}${move.y}`, move);
    }
    while (!outOfRange(move.y) && !outOfRange(move.x) && !pieceOnWay) {
        moves.set(`${move.x}${move.y}`, move);
        xAxis = xAxis + x;
        yAxis = yAxis + y;
        move = newPlace(piece, yAxis, xAxis);
        pieceOnWay = otherPieces.get(`${move.x}${move.y}`);

        if (isEnemyPiece(piece, pieceOnWay) || includeProtectionMoves) {
            moves.set(`${move.x}${move.y}`, move);
        }
    }
    return moves;
};
const rook = ({
    otherPieces,
    piece,
    includeProtectionMoves,
}: IMoveFunction): Map<string, ISquare> => {
    const forward = lineMoves({
        piece,
        otherPieces,
        y: 1,
        includeProtectionMoves,
    });
    const backwards = lineMoves({
        piece,
        otherPieces,
        y: -1,
        includeProtectionMoves,
    });
    const left = lineMoves({
        piece,
        otherPieces,
        x: -1,
        includeProtectionMoves,
    });
    const right = lineMoves({
        piece,
        otherPieces,
        x: 1,
        includeProtectionMoves,
    });
    return new Map([...forward, ...backwards, ...left, ...right]);
};

const bishop = ({
    otherPieces,
    piece,
    includeProtectionMoves,
}: IMoveFunction): Map<string, ISquare> => {
    const rightUpDiagonal = lineMoves({
        piece,
        otherPieces,
        x: 1,
        y: 1,
        includeProtectionMoves,
    });
    const rightDownDiagonal = lineMoves({
        piece,
        otherPieces,
        x: 1,
        y: -1,
        includeProtectionMoves,
    });
    const leftUpDiagonal = lineMoves({
        piece,
        otherPieces,
        x: -1,
        y: 1,
        includeProtectionMoves,
    });
    const leftDownDiagonal = lineMoves({
        piece,
        otherPieces,
        x: -1,
        y: -1,
        includeProtectionMoves,
    });

    return new Map([
        ...rightDownDiagonal,
        ...rightUpDiagonal,
        ...leftDownDiagonal,
        ...leftUpDiagonal,
    ]);
};

const queen = ({
    otherPieces,
    piece,
    includeProtectionMoves,
}: IMoveFunction): Map<string, ISquare> => {
    const bishopMoves = bishop({ piece, otherPieces, includeProtectionMoves });
    const rookMoves = rook({ piece, otherPieces, includeProtectionMoves });

    return new Map([...bishopMoves, ...rookMoves]);
};

/**
 * verifies if the king can move to a square without being attacked by an enemy piece
 *
 * @param targetSquare square that a piece is going to be moved
 * @param turn current color playing
 * @param otherPieces other pieces on the board
 * @returns a map of the enemy pieces that are attacking the target square, if the map is empty, it means that the king can move to that square
 */
const isKingMoveLegal = (
    targetSquare: ISquare,
    pieceBeingMoved: IPiece,
    turn: "white" | "black",
    otherPieces: Map<string, IPiece>,
): Map<string, ISquare> => {
    const finalMoves: Map<string, ISquare> = new Map();

    // create a copy of the other pieces map to avoid mutating the original map
    const otherPiecesCopy = new Map([...otherPieces]);

    // remove the piece being moved from the map and add it to the target square
    otherPiecesCopy.delete(`${pieceBeingMoved.x}${pieceBeingMoved.y}`);
    otherPiecesCopy.set(`${targetSquare.x}${targetSquare.y}`, pieceBeingMoved);

    // filter the pieces that are enemies of the current turn
    const enemyPieces = Array.from(otherPiecesCopy.values()).filter((piece) => {
        const isWhite = isUpperCase(piece.code);
        return turn === "white" ? !isWhite : isWhite;
    });

    enemyPieces.forEach((piece) => {
        // the check for protected squares is to know if it is capturing a piece that is covered by another enemy piece,
        // this is important to know if the king is in check or not.
        const pieceMoves = moves[piece.code.toLowerCase()]({
            piece,
            otherPieces: otherPiecesCopy,
            includeProtectionMoves: true,
        });
        if (pieceMoves.has(`${targetSquare.x}${targetSquare.y}`)) {
            finalMoves.set(`${piece.x}${piece.y}`, { x: piece.x, y: piece.y });
        }
    });

    return finalMoves;
};

/**
 * gets the pieces that are attacking the king and if the king is in check or not
 *
 * @param turn current color
 * @param otherPieces pieces on the board
 * @returns an object with the pieces that are attacking the king, if the king is in check and the square of the king
 */
const getKingInCheck = (
    turn: "white" | "black",
    otherPieces: Map<string, IPiece>,
) => {
    const piecesArray = Array.from(otherPieces.values());

    const enemyPieces = piecesArray.filter((piece) => {
        const isWhite = isUpperCase(piece.code);
        return turn === "white" ? !isWhite : isWhite;
    });

    const king = piecesArray.find((piece) => {
        return (
            piece.code.toLowerCase() === "k" &&
            (turn === "white"
                ? isUpperCase(piece.code)
                : !isUpperCase(piece.code))
        );
    });

    if (!king) {
        throw new Error(`The king of color ${turn} is not on the board`);
    }

    const kingSquare = { x: king.x, y: king.y };

    const piecesAttackingKing = new Map<string, IAttackingPieces>();

    enemyPieces.forEach((piece) => {
        const pieceMoves = moves[piece.code.toLowerCase()]({
            piece,
            otherPieces,
            includeProtectionMoves: true,
        });
        if (pieceMoves.has(`${kingSquare.x}${kingSquare.y}`)) {
            const attackingPiece: IAttackingPieces = {
                piece,
                moves: pieceMoves,
            };
            piecesAttackingKing.set(`${piece.x}${piece.y}`, attackingPiece);
        }
    });

    return {
        piecesAttackingKing,
        isInCheck: piecesAttackingKing.size > 0,
        kingSquare,
    };
};

const getMovesToBlockCheck = (
    piecesAttackingKing: Map<string, IAttackingPieces>,
    kingSquare: ISquare,
    friendlyPieces: Map<string, IPiece>,
): Map<string, ISquare> => {
    const movesToBlockCheck: Map<string, ISquare> = new Map();

    // if more than one piece is attacking the king, there's no way to block the check, the only way to get out of check is to move the king
    if (piecesAttackingKing.size > 1) {
        return movesToBlockCheck;
    }

    const attackingPiece = Array.from(piecesAttackingKing.values())[0];

    // if the attacking piece is a pawn, the only way to block the check is to capture the pawn
    // or move the king, because pawns can only attack diagonally, so there's no way to block the check with another piece
    if (attackingPiece.piece.code.toLowerCase() === "p") {
        return movesToBlockCheck;
    }

    const friendlyPiecesArray = Array.from(friendlyPieces.values());
    const friendlyPiecesMoves = friendlyPiecesArray.map((piece) => {
        const pieceMoves = moves[piece.code.toLowerCase()]({
            piece,
            otherPieces: friendlyPieces,
        });
        return { piece, moves: pieceMoves };
    });
    if (attackingPiece.piece.code.toLowerCase() === "n") {
        // if the attacking piece is a knight, the only way to block the check is to capture the knight
        friendlyPiecesMoves.forEach(({ piece, moves }) => {
            const x = attackingPiece.piece.x;
            const y = attackingPiece.piece.y;
            if (moves.has(`${x}${y}`)) {
                movesToBlockCheck.set(`${x}${y}`, { x, y });
            }
        });
        return movesToBlockCheck;
    }

    const attackingPieceMoves = attackingPiece.moves;

    // if the attacking piece is a rook, bishop or queen, the friendly pieces can block the check by moving to any square between the attacking piece and the king

    // get the squares between the attacking piece and the king
    const squaresBetween = Array.from(attackingPieceMoves.values()).filter(
        (square) => {
            const isBetweenX =
                (square.x > kingSquare.x &&
                    square.x < attackingPiece.piece.x) ||
                (square.x < kingSquare.x && square.x > attackingPiece.piece.x);
            const isBetweenY =
                (square.y > kingSquare.y &&
                    square.y < attackingPiece.piece.y) ||
                (square.y < kingSquare.y && square.y > attackingPiece.piece.y);
            return isBetweenX || isBetweenY;
        },
    );
    friendlyPiecesMoves.forEach(({ piece, moves }) => {
        squaresBetween.forEach((square) => {
            if (moves.has(`${square.x}${square.y}`)) {
                movesToBlockCheck.set(`${square.x}${square.y}`, square);
            }
        });
    });

    return movesToBlockCheck;
};

const king = ({
    otherPieces,
    piece,
    includeProtectionMoves,
}: IMoveFunction): Map<string, ISquare> => {
    const moves: Map<string, ISquare> = new Map();

    const front = newPlace(piece, 1);
    const back = newPlace(piece, -1);
    const left = newPlace(piece, 0, -1);
    const right = newPlace(piece, 0, 1);
    const rightUpDiagonal = newPlace(piece, 1, 1);
    const rightDownDiagonal = newPlace(piece, -1, 1);
    const leftUpDiagonal = newPlace(piece, 1, -1);
    const leftDownDiagonal = newPlace(piece, -1, -1);

    const directions = [
        front,
        back,
        left,
        right,
        leftDownDiagonal,
        leftUpDiagonal,
        rightDownDiagonal,
        rightUpDiagonal,
    ];

    const isWhite = isUpperCase(piece.code) ? "white" : "black";

    directions.forEach((direction) => {
        if (outOfRange(direction.x) || outOfRange(direction.y)) {
            return;
        }
        const pieceOnWay = otherPieces.get(`${direction.x}${direction.y}`);
        if (
            pieceOnWay &&
            !isEnemyPiece(piece, pieceOnWay) &&
            !includeProtectionMoves
        ) {
            return;
        }

        // prevent the king from moving to a square that is attacked by an enemy piece
        const attackedSquares = isKingMoveLegal(
            direction,
            piece,
            isWhite,
            otherPieces,
        );
        if (attackedSquares.size > 0) {
            return;
        }

        moves.set(`${direction.x}${direction.y}`, direction);
    });

    return moves;
};

const moves: Record<string, (args: IMoveFunction) => Map<string, ISquare>> = {
    p: pawn,
    n: knight,
    r: rook,
    b: bishop,
    q: queen,
    k: king,
};
export const useMoves = ({ boardPieces }: IPossibleMovesArg) => {
    const possibleMoves = (piece: IPiece): Map<string, ISquare> => {
        if (!piece) {
            throw new Error(
                "The piece is undefined, there is not any moves to verify",
            );
        }

        if (!isPieceCodeValid(piece.code)) {
            throw new Error(`The piece code: "${piece.code}" does not exists`);
        }

        const move = moves[piece.code.toLowerCase()];

        if (!move) {
            return new Map();
        }

        const isWhite = isUpperCase(piece.code) ? "white" : "black";
        const isKing = piece.code.toLowerCase() === "k";

        const kingCheckContext = getKingInCheck(isWhite, boardPieces);

        // if the king is in check, the piece can only move to a square that blocks the check or captures the attacking piece
        if (kingCheckContext.isInCheck && !isKing) {
            const piecesAttackingKing = kingCheckContext.piecesAttackingKing;
            const kingSquare = kingCheckContext.kingSquare;

            const movesToBlockCheck: Map<string, ISquare> =
                getMovesToBlockCheck(
                    piecesAttackingKing,
                    kingSquare,
                    boardPieces,
                );

            const pieceMoves = move({ otherPieces: boardPieces, piece });

            const filteredMoves = new Map<string, ISquare>();

            pieceMoves.forEach((move, key) => {
                if (movesToBlockCheck.has(key)) {
                    filteredMoves.set(key, move);
                }
            });

            return filteredMoves;
        }

        return move({ otherPieces: boardPieces, piece });
    };
    return {
        possibleMoves,
        isKingMoveLegal,
    };
};
