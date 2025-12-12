import {ErrorBoundary} from "react-error-boundary";
import {Suspense} from "react";
import {GameDetailPageContent} from "../components/game/GameDetailContent.tsx";
import {GameDetailErrorFallback} from "../components/game/GameDetailErrorFallback.tsx";
import {GameDetailPageFallback} from "../components/game/GameDetailPageFallback.tsx";

export function GameDetailPage() {
    return (
        <ErrorBoundary fallback={<GameDetailErrorFallback/>}>
            <Suspense fallback={<GameDetailPageFallback/>}>
                <GameDetailPageContent/>
            </Suspense>
        </ErrorBoundary>
    );
}