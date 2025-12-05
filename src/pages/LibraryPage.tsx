import { Suspense, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useNavigate } from "react-router";
import {
    Alert,
    Box,
    Skeleton,
    Typography,
    ToggleButton,
    ToggleButtonGroup,
    TextField,
    InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { usePlayerLibrary, useToggleFavourite } from "../hooks/useLibrary";
import { LibraryGameCard } from "../components/LibraryGameCard.tsx";
import { SideBar } from "../components/SideBar";

export function LibraryPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LibraryFallback />}>
                <LibraryPageContent />
            </Suspense>
        </ErrorBoundary>
    );
}

function LibraryPageContent() {
    const navigate = useNavigate();
    const { data: libraryItems, isLoading } = usePlayerLibrary();
    const { mutate: toggleFavourite } = useToggleFavourite();

    const [filter, setFilter] = useState<"all" | "favourites">("all");
    const [searchQuery, setSearchQuery] = useState("");

    if (isLoading || !libraryItems) {
        return <LibraryFallback />;
    }

    const handleGameClick = (gameId: string) => {
        navigate(`/library/game/${gameId}`);
    };

    const filteredItems = libraryItems
        .filter((item) => {
            if (filter === "favourites" && !item.isFavourite) return false;
            return !(searchQuery && !item.gameName.toLowerCase().includes(searchQuery.toLowerCase()));

        })
        .sort((a, b) => {
            if (a.isFavourite && !b.isFavourite) return -1;
            if (!a.isFavourite && b.isFavourite) return 1;
            return b.playTime - a.playTime;
        });

    return (
        <Box display="flex" gap={4}>
            <SideBar />

            <Box sx={{ flex: 1, pb: 4 }}>
                <Typography variant="h4" color="primary" marginY={4}>
                    My Library
                </Typography>

                <Box display="flex" gap={2} mb={4} flexWrap="wrap" alignItems="center">
                    <TextField
                        placeholder="Search games..."
                        size="small"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        slotProps={{
                            input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}}
                        sx={{ minWidth: 250 }}
                    />

                    <ToggleButtonGroup
                        value={filter}
                        exclusive
                        onChange={(_, newFilter) => {
                            if (newFilter !== null) setFilter(newFilter);
                        }}
                        size="small"
                    >
                        <ToggleButton value="all">
                            All Games ({libraryItems.length})
                        </ToggleButton>
                        <ToggleButton value="favourites">
                            Favourites ({libraryItems.filter((i) => i.isFavourite).length})
                        </ToggleButton>
                    </ToggleButtonGroup>
                </Box>

                {filteredItems.length === 0 ? (
                    <Box textAlign="center" py={8}>
                        <Typography variant="h6" color="text.secondary">
                            {searchQuery
                                ? "No games found matching your search"
                                : filter === "favourites"
                                    ? "No favourite games yet"
                                    : "Your library is empty"}
                        </Typography>
                    </Box>
                ) : (
                    <Box display="flex" flexWrap="wrap" gap={3}>
                        {filteredItems.map((item) => (
                            <LibraryGameCard
                                key={item.id}
                                item={item}
                                onToggleFavourite={toggleFavourite}
                                onClick={() => handleGameClick(item.gameId)}
                            />
                        ))}
                    </Box>
                )}
            </Box>
        </Box>
    );
}

function LibraryFallback() {
    return (
        <Box display="flex" gap={4}>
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