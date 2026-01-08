import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router";
import {
    Box,
    Typography,
} from "@mui/material";
import { usePlayerLibrary, useToggleFavourite } from "../../hooks/useLibrary";
import { LibraryGameCard } from "../cards/LibraryGameCard.tsx";
import { LibrarySideBar } from "../bars/LibrarySideBar.tsx";
import { LibraryFilterBar } from "../bars/LibraryFilterBar.tsx";

export function LibraryView() {
    const navigate = useNavigate();
    const { data: libraryItems = [], isLoading } = usePlayerLibrary();
    const { mutate: toggleFavourite } = useToggleFavourite();

    const [searchQuery, setSearchQuery] = useState("");
    const [quickFilter, setQuickFilter] = useState<"all" | "favourites">("all");
    const [openPopoverId, setOpenPopoverId] = useState<string | null>(null);
    const [filters, setFilters] = useState({
        favorites: false,
        unplayed: false,
        multiplayer: false,
        singleplayer: false,
        available: false,
        unavailable: false,
    });
    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
        const saved = localStorage.getItem('librarySidebarCollapsed');
        return saved ? JSON.parse(saved) : false;
    });

    useEffect(() => {
        localStorage.setItem('librarySidebarCollapsed', JSON.stringify(sidebarCollapsed));
    }, [sidebarCollapsed]);

    const handleToggleSidebar = () => {
        setSidebarCollapsed(!sidebarCollapsed);
    };

    const handleGameClick = (gameId: string) => {
        navigate(`/store/game/${gameId}`);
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
                const matchesAvailable = !filters.available || !item.isAvailable;
                const matchesUnavailable = !filters.unavailable || item.isAvailable;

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
        multiplayer: libraryItems.filter(i => i.isMultiplayer).length,
        singleplayer: libraryItems.filter(i => !i.isMultiplayer).length,
        available: libraryItems.filter(i => !i.isAvailable).length,
        unavailable: libraryItems.filter(i => i.isAvailable).length,

    }), [libraryItems]);

    if (isLoading) {
        return null;
    }

    return (
        <Box display="flex" gap={4}>
            <LibrarySideBar
                libraryStats={stats}
                filters={filters}
                onFilterChange={setFilters}
                collapsed={sidebarCollapsed}
                onToggle={handleToggleSidebar}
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
                                isPopoverOpen={openPopoverId === item.id}
                                onPopoverOpen={() => setOpenPopoverId(item.id)}
                                onPopoverClose={() => setOpenPopoverId(null)}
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
