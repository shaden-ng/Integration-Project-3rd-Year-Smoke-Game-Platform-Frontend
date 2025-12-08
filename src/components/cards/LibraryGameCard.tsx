import {
    Card,
    CardMedia,
    Box,
    Typography,
    IconButton,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useState, useRef } from "react";
import type { LibraryItem } from "../../model/LibraryItem.ts";
import { LibraryGameCardPopover } from "../dialogs/LibraryGameCardPopover.tsx";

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

    return (
        <>
            <Card
                ref={cardRef}
                sx={{
                    width: 280,
                    height: 380,
                    cursor: "pointer",
                    position: "relative",
                    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3), 0 2px 4px rgba(0, 0, 0, 0.2)",
                    borderRadius: 2,
                    overflow: "hidden",
                    "&:hover": {
                        transform: "scale(1.05)",
                        boxShadow: "0 12px 24px rgba(0, 0, 0, 0.5), 0 8px 16px rgba(0, 0, 0, 0.3)",
                    },
                }}
                onClick={onClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >

                <CardMedia
                    component="img"
                    height="380"
                    image={item.mainImage}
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

            <LibraryGameCardPopover
                item={item}
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                onToggleFavourite={onToggleFavourite}
                onClick={onClick}
                onMouseEnter={handlePopoverMouseEnter}
                onMouseLeave={handlePopoverMouseLeave}
            />
        </>
    );
}