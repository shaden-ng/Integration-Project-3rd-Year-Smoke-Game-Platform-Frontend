import {
    Card,
    CardMedia,
    Box,
    Typography,
    IconButton,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import {useRef} from "react";
import type { LibraryItem } from "../../model/LibraryItem.ts";
import { LibraryGameCardPopover } from "../dialogs/LibraryGameCardPopover.tsx";

interface LibraryGameCardProps {
    item: LibraryItem;
    isPopoverOpen: boolean;
    onPopoverOpen: () => void;
    onPopoverClose: () => void;
    onToggleFavourite: (itemId: string) => void;
    onClick: () => void;
}

export function LibraryGameCard({ item, isPopoverOpen, onPopoverOpen, onPopoverClose, onToggleFavourite, onClick }: LibraryGameCardProps) {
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
                onPopoverOpen();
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
                onPopoverClose();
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
                onPopoverClose();
            }
        }, 100);
    };

    const handleClose = () => {
        onPopoverClose();
        isHoveringCardRef.current = false;
        isHoveringPopoverRef.current = false;
    };

    return (
        <>
            <Card
                ref={cardRef}
                sx={{
                    width: 280,
                    height: 380,
                    cursor: "pointer",
                    position: "relative",
                    borderRadius: 3,
                    overflow: "hidden",
                    background: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease, border-color 0.3s ease',
                    boxShadow: 2,
                    "&:hover": {
                        transform: "scale(1.05) translateY(-8px)",
                        boxShadow: '0 16px 48px rgba(0, 229, 255, 0.3), 0 0 40px rgba(0, 229, 255, 0.2)',
                        borderColor: 'primary.main',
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
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src = "https://static.vecteezy.com/system/resources/previews/022/059/000/non_2x/no-image-available-icon-vector.jpg";
                    }}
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
                        <FavoriteIcon sx={{ color: "error.main" }} />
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
                open={isPopoverOpen}
                anchorEl={cardRef.current}
                onClose={handleClose}
                onToggleFavourite={onToggleFavourite}
                onMouseEnter={handlePopoverMouseEnter}
                onMouseLeave={handlePopoverMouseLeave}
            />
        </>
    );
}