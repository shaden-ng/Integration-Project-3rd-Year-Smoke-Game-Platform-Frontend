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
                    clipPath: 'polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px))',
                    background: 'linear-gradient(135deg, #14141f 0%, #1a1a2e 100%)',
                    border: item.isFavourite ? '2px solid #ff006e' : '1px solid rgba(0, 217, 255, 0.3)',
                    boxShadow: item.isFavourite
                        ? "0 4px 20px rgba(255, 0, 110, 0.3)"
                        : "0 4px 20px rgba(0, 0, 0, 0.6)",
                    borderRadius: 0,
                    overflow: "hidden",
                    transition: "all 0.3s ease-in-out",
                    animation: item.isFavourite ? 'borderPulse 2s ease-in-out infinite' : 'none',
                    "@keyframes borderPulse": {
                        "0%, 100%": {
                            borderColor: '#ff006e',
                            boxShadow: "0 4px 20px rgba(255, 0, 110, 0.3)",
                        },
                        "50%": {
                            borderColor: '#ff006e',
                            boxShadow: "0 4px 30px rgba(255, 0, 110, 0.6), 0 0 20px rgba(255, 0, 110, 0.4)",
                        },
                    },
                    "&:hover": {
                        transform: "scale(1.05)",
                        border: '2px solid #00d9ff',
                        boxShadow: "0 12px 40px rgba(0, 217, 255, 0.4), 0 0 20px rgba(0, 217, 255, 0.3)",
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
                        bgcolor: "rgba(10, 10, 15, 0.8)",
                        border: item.isFavourite ? '1px solid #ff006e' : '1px solid rgba(0, 217, 255, 0.3)',
                        "&:hover": {
                            bgcolor: "rgba(10, 10, 15, 0.95)",
                            boxShadow: item.isFavourite
                                ? "0 0 15px rgba(255, 0, 110, 0.6)"
                                : "0 0 15px rgba(0, 217, 255, 0.6)",
                        },
                        zIndex: 2,
                    }}
                >
                    {item.isFavourite ? (
                        <FavoriteIcon sx={{ color: "#ff006e", filter: "drop-shadow(0 0 5px rgba(255, 0, 110, 0.8))" }} />
                    ) : (
                        <FavoriteBorderIcon sx={{ color: "#00d9ff" }} />
                    )}
                </IconButton>

                <Box
                    sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: "linear-gradient(to top, rgba(10, 10, 15, 0.95) 0%, rgba(10, 10, 15, 0.8) 60%, transparent 100%)",
                        padding: 2,
                        opacity: 1,
                        transition: "opacity 0.3s",
                        borderTop: "1px solid rgba(0, 217, 255, 0.2)",
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" sx={{ color: "#e0e0ff" }}>
                        {item.gameName}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#9ca3af" }}>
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