import { Box, IconButton, Tooltip } from "@mui/material";
import { SideBarSection } from "./SideBarSection.tsx";
import VideogameAssetIcon from '@mui/icons-material/VideogameAsset';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import NewReleasesIcon from '@mui/icons-material/NewReleases';
import GroupsIcon from '@mui/icons-material/Groups';
import PersonIcon from '@mui/icons-material/Person';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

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
    collapsed: boolean;
    onToggle: () => void;
}

export function LibrarySideBar({ libraryStats, filters, onFilterChange, collapsed, onToggle }: LibrarySideBarProps) {
    const allActive = !filters.favorites && !filters.unplayed && !filters.multiplayer && !filters.singleplayer && !filters.available && !filters.unavailable;

    const collectionButtons = [
        {
            label: `All Games (${libraryStats.total})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: false, singleplayer: false, available: false, unavailable: false  }),
            active: allActive,
            icon: <VideogameAssetIcon />
        },
        {
            label: `Favourites (${libraryStats.favourites})`,
            onClick: () => onFilterChange({ favorites: true, unplayed: false, multiplayer: false, singleplayer: false, available: false, unavailable: false  }),
            active: filters.favorites,
            icon: <FavoriteIcon />
        },
        {
            label: `Available (${libraryStats.available})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: false, singleplayer: false, available: true, unavailable: false  }),
            active: filters.available,
            icon: <CheckCircleIcon />
        },
        {
            label: `Unavailable (${libraryStats.unavailable})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: false, singleplayer: false, available: false, unavailable: true  }),
            active: filters.unavailable,
            icon: <CancelIcon />
        },
        {
            label: `Not Played (${libraryStats.unplayed})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: true, multiplayer: false, singleplayer: false, available: false, unavailable: false  }),
            active: filters.unplayed,
            icon: <NewReleasesIcon />
        },
    ];

    const playModeButtons = [
        {
            label: `Multiplayer (${libraryStats.multiplayer})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: true, singleplayer: false, available: false, unavailable: false }),
            active: filters.multiplayer,
            icon: <GroupsIcon />
        },
        {
            label: `Single Player (${libraryStats.singleplayer})`,
            onClick: () => onFilterChange({ favorites: false, unplayed: false, multiplayer: false, singleplayer: true, available: false, unavailable: false  }),
            active: filters.singleplayer,
            icon: <PersonIcon />
        },
    ];

    return (
        <Box
            sx={{
                background: 'rgba(20, 31, 46, 0.8)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(0, 217, 255, 0.2)',
                boxShadow: '0 0 20px rgba(0, 217, 255, 0.1)',
                minWidth: collapsed ? 70 : 210,
                minHeight: "100vh",
                transition: 'min-width 0.3s ease',
            }}
            paddingTop={11}
            paddingX={collapsed ? 1 : 3}
            paddingBottom={10}
        >
            {/* Collapse Toggle Button */}
            <Box display="flex" justifyContent={collapsed ? 'center' : 'flex-end'} mb={2}>
                <Tooltip title={collapsed ? "Expand sidebar" : "Collapse sidebar"} placement="right">
                    <IconButton
                        onClick={onToggle}
                        size="small"
                        sx={{
                            color: 'primary.main',
                            border: '1px solid rgba(0, 217, 255, 0.3)',
                            '&:hover': {
                                background: 'rgba(0, 217, 255, 0.15)',
                                boxShadow: '0 0 10px rgba(0, 217, 255, 0.3)',
                            },
                        }}
                    >
                        {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                    </IconButton>
                </Tooltip>
            </Box>

            <SideBarSection
                sectionName="Collections"
                buttons={collectionButtons}
                collapsed={collapsed}
            />
            <SideBarSection
                sectionName="Play Mode"
                buttons={playModeButtons}
                collapsed={collapsed}
            />
        </Box>
    );
}
