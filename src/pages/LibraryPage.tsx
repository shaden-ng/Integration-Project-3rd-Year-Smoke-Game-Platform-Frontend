import { Suspense, useState, useMemo } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useNavigate } from "react-router";
import {
    Alert,
    Box,
    Skeleton,
    Typography,
} from "@mui/material";
import { usePlayerLibrary, useToggleFavourite } from "../hooks/useLibrary";
import { LibraryGameCard } from "../components/cards/LibraryGameCard.tsx";
import { LibrarySideBar } from "../components/bars/LibrarySideBar.tsx";
import { LibraryFilterBar } from "../components/bars/LibraryFilterBar.tsx";

export function LibraryPage() {
    return (
        <ErrorBoundary fallback={<ErrorFallback/>}>
            <Suspense fallback={<LibraryFallback/>}>
                <LibraryPageContent/>
            </Suspense>
        </ErrorBoundary>
    );
}

function LibraryPageContent() {
    const navigate = useNavigate();
    const { data: libraryItems = [], isLoading } = usePlayerLibrary();
    const { mutate: toggleFavourite } = useToggleFavourite();

    const [searchQuery, setSearchQuery] = useState("");
    const [quickFilter, setQuickFilter] = useState<"all" | "favourites">("all");
    const [filters, setFilters] = useState({
        favorites: false,
        unplayed: false,
        multiplayer: false,
        singleplayer: false,
        available: false,
        unavailable: false,
    });

    const handleGameClick = (gameId: string) => {
        navigate(`/library/game/${gameId}`);
    };

    const filteredItems = useMemo(() => {
        return libraryItems
            .filter((item) => {

                const matchesSearch = !searchQuery ||
                    item.gameName.toLowerCase().includes(searchQuery.toLowerCase());

                const matchesQuickFilter = quickFilter === "all" ||
                    (quickFilter === "favourites" && item.isFavourite);

                const matchesFavorite = !filters.favorites || item.isFavourite;
                const matchesUnplayed = !filters.unplayed || item.playTime === 0;
                const matchesMultiplayer = !filters.multiplayer || item.isMultiplayer;
                const matchesSingleplayer = !filters.singleplayer || !item.isMultiplayer;
                const matchesAvailable = !filters.available || item.isAvailable;
                const matchesUnavailable = !filters.unavailable || !item.isAvailable;

                return matchesSearch && matchesQuickFilter && matchesFavorite &&
                    matchesUnplayed && matchesMultiplayer && matchesSingleplayer && matchesAvailable && matchesUnavailable;
            })
            .sort((a, b) => {
                if (a.isFavourite && !b.isFavourite) return -1;
                if (!a.isFavourite && b.isFavourite) return 1;
                return b.playTime - a.playTime;
            });
    }, [libraryItems, searchQuery, quickFilter, filters]);

    const stats = useMemo(() => ({
        total: libraryItems.length,
        favourites: libraryItems.filter(i => i.isFavourite).length,
        unplayed: libraryItems.filter(i => i.playTime === 0).length,
        //TODO maybe we need these attributes later
        multiplayer: libraryItems.filter(i => i.isMultiplayer).length,
        singleplayer: libraryItems.filter(i => !i.isMultiplayer).length,
        available: libraryItems.filter(i => !i.isAvailable).length,
        unavailable: libraryItems.filter(i => i.isAvailable).length,

    }), [libraryItems]);

    if (isLoading) {
        return <LibraryFallback/>;
    }

    return (
        <Box display="flex" gap={4}>
            <LibrarySideBar
                libraryStats={stats}
                filters={filters}
                onFilterChange={setFilters}
            />

            <Box sx={{ flex: 1, pb: 4 }}>
                <Typography variant="h4" color="primary" marginY={4}>
                    My Library
                </Typography>

                <LibraryFilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    quickFilter={quickFilter}
                    onQuickFilterChange={setQuickFilter}
                    totalGames={libraryItems.length}
                    favouritesCount={libraryItems.filter((i) => i.isFavourite).length}
                />

                {filteredItems.length === 0 ? (
                    <Box textAlign="center" py={8}>
                        <Typography variant="h6" color="text.secondary">
                            {libraryItems.length === 0
                                ? "Your library is empty"
                                : searchQuery
                                    ? "No games found matching your search"
                                    : "No games in this category"}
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