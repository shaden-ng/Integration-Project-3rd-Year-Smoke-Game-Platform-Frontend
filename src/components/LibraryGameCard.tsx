import {
    Card,
    CardMedia,
    Box,
    Typography,
    IconButton,
    Fade,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import type { LibraryItem } from "../model/LibraryItem";

interface LibraryGameCardProps {
    item: LibraryItem;
    onToggleFavourite: (itemId: string) => void;
    onClick: () => void;
}

export function LibraryGameCard({ item, onToggleFavourite, onClick }: LibraryGameCardProps) {
    return (
        <Card
            sx={{
                width: 280,
                height: 380,
                cursor: "pointer",
                position: "relative",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: 6,
                    "& .game-overlay": {
                        opacity: 1,
                    },
                },
            }}
            onClick={onClick}
        >
            {}
            <CardMedia
                component="img"
                height="380"
                image="https://www.coolmathgames.com/sites/default/files/TicTacToe_OG-logo.jpg"
                alt={item.gameName}
                sx={{ objectFit: "cover" }}
            />

            {/* Favourite Button */}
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

            {/* Hover Overlay with Title */}
            <Fade in timeout={300}>
                <Box
                    className="game-overlay"
                    sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 70%, transparent 100%)",
                        padding: 2,
                        opacity: 0,
                        transition: "opacity 0.3s",
                    }}
                >
                    <Typography
                        variant="h6"
                        fontWeight="bold"
                        color="white"
                        sx={{ mb: 0.5 }}
                    >
                        {item.gameName}
                    </Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.8)">
                        Click for details
                    </Typography>
                </Box>
            </Fade>
        </Card>
    );
}