import {ErrorBoundary} from "react-error-boundary";
import {Suspense} from "react";
import {Alert, Box} from "@mui/material";
import { useParams } from "react-router";
import {useGetGame} from "../hooks/useGames.ts";

export function GameDetailPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<GameDetailPageFallback />}>
                <GameDetailPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}


function GameDetailPageContent() {
    const { gameId } = useParams<{ gameId: string }>();
    const { game } = useGetGame(gameId!);

    return (
        <>
            <h1> {game.name}</h1>
        </>
    );
}


function GameDetailPageFallback() {
    return "";
}

function ErrorFallback() {
    return (
        <Box display="flex" justifyContent="center" p={4}>
            <Alert severity="error">
                <strong>Failed to load game detail page</strong>
                <br />
                Please try again later.
            </Alert>
        </Box>
    );
}