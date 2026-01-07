import {
    Box,
    Typography,
    IconButton,
    Popover,
    Button,
    Chip,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CloseIcon from "@mui/icons-material/Close";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import type { LibraryItem } from "../../model/LibraryItem.ts";
import { GameScreenshotCarousel } from "../carousel/GameScreenshotCarousel.tsx";
import {useNavigate} from "react-router";

interface LibraryGameCardPopoverProps {
    item: LibraryItem;
    open: boolean;
    anchorEl: HTMLElement | null;
    onClose: () => void;
    onToggleFavourite: (itemId: string) => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

export function LibraryGameCardPopover({
    item,
    open,
    anchorEl,
    onClose,
    onToggleFavourite,
    onMouseEnter,
    onMouseLeave,
}: LibraryGameCardPopoverProps) {
    const navigate = useNavigate();

    const screenshots = item.screenshots && item.screenshots.length > 0
        ? item.screenshots
        : item.mainImage ? [item.mainImage] : ['https://static.vecteezy.com/system/resources/previews/022/059/000/non_2x/no-image-available-icon-vector.jpg'];


    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
            transformOrigin={{
                vertical: "top",
                horizontal: "left",
            }}
            disableRestoreFocus
            sx={{
                pointerEvents: "none",
                "& .MuiPopover-paper": {
                    pointerEvents: "auto",
                    bgcolor: "#1b2838",
                    backgroundImage: "none",
                    width: 500,
                    maxWidth: "90vw",
                    ml: 1,
                },
            }}
            slotProps={{
                paper: {
                    onMouseEnter: onMouseEnter,
                    onMouseLeave: onMouseLeave,
                },
            }}
        >
            <Box sx={{ p: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h5" fontWeight="bold" color="white">
                        {item.gameName}
                    </Typography>
                    <IconButton
                        onClick={onClose}
                        sx={{ color: "white" }}
                        size="small"
                    >
                        <CloseIcon />
                    </IconButton>
                </Box>

                <GameScreenshotCarousel
                    screenshots={screenshots}
                    gameName={item.gameName}
                    isOpen={open}
                />

                <Box display="flex" gap={2} mb={2} flexWrap="wrap" alignItems="center">
                    <Box display="flex" flexDirection="column">
                        <Typography
                            variant="body2"
                            sx={{
                                color: "#67c1f5",
                                fontWeight: "bold",
                            }}
                        >
                            TIME PLAYED
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                color: "#67c1f5",
                                fontWeight: "bold",
                            }}
                        >
                            {item.playTime || 0} hours played
                        </Typography>
                    </Box>
                    <Chip
                        label={item.isFavourite ? "Favourite" : "Add to Favourites"}
                        icon={item.isFavourite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                        size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavourite(item.id);
                        }}
                        sx={{
                            bgcolor: item.isFavourite
                                ? "rgba(255, 68, 68, 0.2)"
                                : "rgba(255, 255, 255, 0.1)",
                            color: item.isFavourite ? "error.main" : "white",
                            cursor: "pointer",
                            "&:hover": {
                                bgcolor: item.isFavourite
                                    ? "rgba(255, 68, 68, 0.3)"
                                    : "rgba(255, 255, 255, 0.2)",
                            },
                        }}
                    />
                </Box>

                <Box display="flex" flexDirection="column" gap={1.5}>
                    <Button
                        variant="contained"
                        startIcon={<PlayArrowIcon />}
                        onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                            navigate(`/lobby`);
                        }}
                        fullWidth
                        sx={{
                            bgcolor: "#5c7e10",
                            "&:hover": { bgcolor: "#6d9913" },
                        }}
                    >
                        Play Now
                    </Button>
                    <Button
                        variant="outlined"
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/store/game/${item.gameId}`);
                        }}
                        fullWidth
                        sx={{
                            borderColor: "rgba(255,255,255,0.3)",
                            color: "white",
                            "&:hover": {
                                borderColor: "white",
                                bgcolor: "rgba(255,255,255,0.1)",
                            },
                        }}
                    >
                        View Details
                    </Button>
                </Box>
            </Box>
        </Popover>
    );
}
