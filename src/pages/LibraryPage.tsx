import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import {
    Alert,
    Box,
    Skeleton,
} from "@mui/material";
import { LibraryView } from "../components/views/LibraryView";

export function LibraryPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LibraryFallback />}>
                <LibraryView />
            </Suspense>
        </ErrorBoundary>
    );
}

function LibraryFallback() {
    return (
        <Box display="flex" gap={4} mt={8}>
            <Box sx={{ backgroundColor: "#004d50", paddingTop: 3, paddingX: 3, minWidth: 200 }}>
                <Skeleton width={125} height={50} />
            </Box>
            <Box sx={{ flex: 1 }}>
                <Skeleton width={200} height={60} sx={{ mb: 4 }} />
                <Box display="flex" flexWrap="wrap" gap={3}>
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} variant="rounded" width={280} height={380} />
                    ))}
                </Box>
            </Box>
        </Box>
    );
}

function ErrorFallback() {
    return (
        <Box display="flex" justifyContent="center" p={4}>
            <Alert severity="error">
                <strong>Failed to load library</strong>
                <br />
                Please try again later.
            </Alert>
        </Box>
    );
}
