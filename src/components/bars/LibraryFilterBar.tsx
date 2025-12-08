import {
    Box,
    TextField,
    InputAdornment,
    ToggleButton,
    ToggleButtonGroup,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

interface LibraryFiltersProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    quickFilter: "all" | "favourites";
    onQuickFilterChange: (value: "all" | "favourites") => void;
    totalGames: number;
    favouritesCount: number;
}

export function LibraryFilterBar({
    searchQuery,
    onSearchChange,
    quickFilter,
    onQuickFilterChange,
    totalGames,
    favouritesCount,
}: LibraryFiltersProps) {
    return (
        <Box display="flex" gap={2} mb={4} flexWrap="wrap" alignItems="center">
            <TextField
                placeholder="Search games..."
                size="small"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }
                }}
                sx={{ minWidth: 250 }}
            />

            <ToggleButtonGroup
                value={quickFilter}
                exclusive
                onChange={(_, newFilter) => {
                    if (newFilter !== null) onQuickFilterChange(newFilter);
                }}
                size="small"
            >
                <ToggleButton value="all">
                    All Games ({totalGames})
                </ToggleButton>
                <ToggleButton value="favourites">
                    Favourites ({favouritesCount})
                </ToggleButton>
            </ToggleButtonGroup>
        </Box>
    );
}
