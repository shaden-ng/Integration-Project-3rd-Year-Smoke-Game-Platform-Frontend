import type {Game} from "../../model/Game.ts";
import {Button, Card, CardActions, CardContent, CardMedia, Typography, Box} from "@mui/material";

interface GameProps {
    game: Game;
    onClick: () => void;
}

export function GameView({game, onClick}: GameProps) {

    return (
        <Card
            onClick={onClick}
            sx={{
                maxWidth: 400,
                minWidth: 300,
                clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
                background: 'linear-gradient(135deg, #14141f 0%, #1a1a2e 100%)',
                border: '1px solid rgba(0, 217, 255, 0.3)',
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.6)",
                borderRadius: 0,
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                    transform: "translateY(-8px)",
                    border: '1px solid #00d9ff',
                    boxShadow: "0 8px 40px rgba(0, 217, 255, 0.4), 0 0 20px rgba(0, 217, 255, 0.3)",
                    cursor: "pointer",
                },
            }}>
            <CardMedia
                component="img"
                height="140"
                image={game.displayImage}
            />
            <Box sx={{display: "flex", justifyContent: "flex-start"}}>
                <CardContent>
                    <Typography gutterBottom variant="h3" fontSize={"1.5rem"} fontWeight={"bolder"}>
                        {game.name}
                    </Typography>
                    <Typography variant="body2" >
                        {game.description}
                    </Typography>
                    <Typography
                        gutterBottom
                        variant="h6"
                        fontWeight={"bolder"}
                        sx={{
                            textAlign: "end",
                            paddingLeft: "9rem",
                            color: game.price === 0 ? '#39ff14' : '#00d9ff',
                            textShadow: game.price === 0
                                ? '0 0 10px rgba(57, 255, 20, 0.5)'
                                : '0 0 10px rgba(0, 217, 255, 0.5)',
                        }}
                    >
                        {game.price === 0 ? "Free" : `€${game.price}`}
                    </Typography>
                </CardContent>
            </Box>
            <CardActions>
                <Button variant={"contained"} fullWidth>
                    {game.price === 0 ? "Add To Library" : `Buy Now`}
                </Button>
            </CardActions>
        </Card>
    );
}