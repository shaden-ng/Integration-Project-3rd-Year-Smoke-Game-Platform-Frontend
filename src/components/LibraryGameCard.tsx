import {
    Card,
    CardMedia,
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
import { useState, useRef } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import type { LibraryItem } from "../model/LibraryItem";

interface LibraryGameCardProps {
    item: LibraryItem;
    onToggleFavourite: (itemId: string) => void;
    onClick: () => void;
}

export function LibraryGameCard({ item, onToggleFavourite, onClick }: LibraryGameCardProps) {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const hoverTimerRef = useRef<number | null>(null);
    const isHoveringCardRef = useRef(false);
    const isHoveringPopoverRef = useRef(false);

    const handleMouseEnter = () => {
        isHoveringCardRef.current = true;

        if (hoverTimerRef.current) {
            clearTimeout(hoverTimerRef.current);
        }

        hoverTimerRef.current = window.setTimeout(() => {
            if (cardRef.current && isHoveringCardRef.current) {
                setAnchorEl(cardRef.current);
            }
        }, 400);
    };

    const handleMouseLeave = () => {
        isHoveringCardRef.current = false;

        if (hoverTimerRef.current) {
            clearTimeout(hoverTimerRef.current);
            hoverTimerRef.current = null;
        }

        setTimeout(() => {
            if (!isHoveringCardRef.current && !isHoveringPopoverRef.current) {
                setAnchorEl(null);
            }
        }, 100);
    };

    const handlePopoverMouseEnter = () => {
        isHoveringPopoverRef.current = true;
    };

    const handlePopoverMouseLeave = () => {
        isHoveringPopoverRef.current = false;

        setTimeout(() => {
            if (!isHoveringCardRef.current && !isHoveringPopoverRef.current) {
                setAnchorEl(null);
            }
        }, 100);
    };

    const handleClose = () => {
        setAnchorEl(null);
        isHoveringCardRef.current = false;
        isHoveringPopoverRef.current = false;
    };

    const open = Boolean(anchorEl);

    const screenshots = item.screenshots && item.screenshots.length > 0
        ? item.screenshots
        : ["https://www.coolmathgames.com/sites/default/files/TicTacToe_OG-logo.jpg"];

//TODO show the names in the card or only when hovered like in steam

    return (
        <>
            <Card
                ref={cardRef}
                sx={{
                    width: 280,
                    height: 380,
                    cursor: "pointer",
                    position: "relative",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    "&:hover": {
                        transform: "scale(1.05)",
                        boxShadow: 6,
                    },
                }}
                onClick={onClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >

                <CardMedia
                    component="img"
                    height="380"
                    image={screenshots[0]}
                    alt={item.gameName}
                    sx={{ objectFit: "cover" }}
                />

                <IconButton
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavourite(item.id);
                    }}
                    sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        bgcolor: "rgba(0, 0, 0, 0.7)",
                        "&:hover": { bgcolor: "rgba(0, 0, 0, 0.9)" },
                        zIndex: 2,
                    }}
                >
                    {item.isFavourite ? (
                        <FavoriteIcon sx={{ color: "#ff4444" }} />
                    ) : (
                        <FavoriteBorderIcon sx={{ color: "white" }} />
                    )}
                </IconButton>

                {/*opacity: 1*/}
                <Box
                    sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 70%, transparent 100%)",
                        padding: 2,
                        opacity: 1,
                        transition: "opacity 0.3s",
                        /*".MuiCard-root:hover &": {
                            opacity: 1,
                        },*/
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" color="white">
                        {item.gameName}
                    </Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.8)">
                        Click for details
                    </Typography>
                </Box>
            </Card>

            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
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
                        onMouseEnter: handlePopoverMouseEnter,
                        onMouseLeave: handlePopoverMouseLeave,
                    },
                }}
            >
                <Box sx={{ p: 2 }}>

                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography variant="h5" fontWeight="bold" color="white">
                            {item.gameName}
                        </Typography>
                        <IconButton
                            onClick={handleClose}
                            sx={{ color: "white" }}
                            size="small"
                        >
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    <Box
                        sx={{
                            width: "100%",
                            mb: 2,
                            "& .carousel .slide": {
                                background: "#000",
                            },
                            "& .carousel .thumb": {
                                borderColor: "transparent !important",
                            },
                            "& .carousel .thumb.selected, & .carousel .thumb:hover": {
                                borderColor: "#67c1f5 !important",
                            },
                            "& .carousel.carousel-slider .control-arrow": {
                                bgcolor: "rgba(0, 0, 0, 0.5)",
                                "&:hover": {
                                    bgcolor: "rgba(0, 0, 0, 0.8)",
                                },
                            },
                        }}
                    >
                        <Carousel
                            showArrows={screenshots.length > 1}
                            showThumbs={screenshots.length > 1}
                            showStatus={false}
                            infiniteLoop
                            autoPlay={false}
                            interval={5000}
                            transitionTime={500}
                            thumbWidth={80}
                            renderThumbs={() =>
                                screenshots.map((screenshot, index) => (
                                    <img
                                        key={index}
                                        src={screenshot}
                                        alt={`${item.gameName} screenshot ${index + 1}`}
                                        style={{
                                            height: "50px",
                                            objectFit: "cover",
                                        }}
                                    />
                                ))
                            }
                        >
                            {screenshots.map((screenshot, index) => (
                                <div key={index}>
                                    <img
                                        src={screenshot}
                                        alt={`${item.gameName} screenshot ${index + 1}`}
                                        style={{
                                            maxHeight: "300px",
                                            objectFit: "contain",
                                        }}
                                    />
                                </div>
                            ))}
                        </Carousel>
                    </Box>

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
                                color: item.isFavourite ? "#ff4444" : "white",
                                cursor: "pointer",
                                "&:hover": {
                                    bgcolor: item.isFavourite
                                        ? "rgba(255, 68, 68, 0.3)"
                                        : "rgba(255, 255, 255, 0.2)",
                                },
                            }}
                        />
                    </Box>

                    <Box display="flex" gap={1.5}>
                        <Button
                            variant="contained"
                            startIcon={<PlayArrowIcon />}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClose();
                                onClick();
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
                                handleClose();
                                onClick();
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
        </>
    );
}