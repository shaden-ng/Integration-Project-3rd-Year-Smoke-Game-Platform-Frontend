import { Box } from "@mui/material";
import { SideBarSection } from "./SideBarSection.tsx";

interface Filters {
    favorites: boolean;
    unplayed: boolean;
    multiplayer: boolean;
    singleplayer: boolean;
    available: boolean;
    unavailable: boolean;
}

interface LibrarySideBarProps {
    libraryStats: {
        total: number;
        favourites: number;
        unplayed: number;
        multiplayer: number;
        singleplayer: number;
        available: number;
        unavailable: number;
    };
    filters: Filters;
    onFilterChange: (filters: Filters) => void;
}
//TODO might delete all games and favourite filter
export function LibrarySideBar({ libraryStats, filters, onFilterChange }: LibrarySideBarProps) {
    const allActive = !filters.favorites && !filters.unplayed && !filters.multiplayer && !filters.singleplayer && !filters.available && !filters.unavailable;

    const collectionButtons = [
        {
            label: `All Games (${libraryStats.total})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: false, singleplayer: false, available: false, unavailable: false  }),
            active: allActive
        },
        {
            label: `Favourites (${libraryStats.favourites})`,
            onClick: () => onFilterChange({ favorites: true, unplayed: false, multiplayer: false, singleplayer: false, available: false, unavailable: false  }),
            active: filters.favorites
        },
        {
            label: `Available (${libraryStats.available})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: false, singleplayer: false, available: true, unavailable: false  }),
            active: filters.available
        },
        {
            label: `Unavailable (${libraryStats.unavailable})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: false, singleplayer: false, available: false, unavailable: true  }),
            active: filters.unavailable
        },
        {
            label: `Not Played (${libraryStats.unplayed})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: true, multiplayer: false, singleplayer: false, available: false, unavailable: false  }),
            active: filters.unplayed
        },

    ];

    const playModeButtons = [
        {
            label: `Multiplayer (${libraryStats.multiplayer})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: true, singleplayer: false, available: false, unavailable: false }),
            active: filters.multiplayer
        },
        {
            label: `Single Player (${libraryStats.singleplayer})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: false, singleplayer: true, available: false, unavailable: false  }),
            active: filters.singleplayer
        },
    ];

    return (
        <Box sx={{ backgroundColor: "primary.dark", minWidth: 210 , minHeight: "100vh"}} paddingTop={3} paddingX={3}>
            <SideBarSection sectionName="Collections" buttons={collectionButtons} />
            <SideBarSection sectionName="Play Mode" buttons={playModeButtons} />
        </Box>
    );
}