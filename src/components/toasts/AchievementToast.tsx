import { Box, Typography, Fade, Slide } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import './AchievementToast.css';

export interface AchievementToastProps {
    title: string;
    description: string;
    iconUrl?: string;
    pointsReward?: number;
    isVisible: boolean;
}

export function AchievementToast({
    title,
    description,
    iconUrl,
    pointsReward,
    isVisible,
}: AchievementToastProps) {
    return (
        <Slide
            direction="down"
            in={isVisible}
            mountOnEnter
            unmountOnExit
            timeout={{ enter: 500, exit: 400 }}
        >
            <Box className="achievement-toast">
                <Fade in={isVisible} timeout={600}>
                    <Box className="achievement-toast__content">
                        <Box className="achievement-toast__icon-container">
                            {iconUrl ? (
                                <img
                                    src={iconUrl}
                                    alt={title}
                                    className="achievement-toast__icon-image"
                                />
                            ) : (
                                <EmojiEventsIcon
                                    className="achievement-toast__icon-default"
                                    sx={{ fontSize: 48, color: '#39ff14', filter: 'drop-shadow(0 0 8px rgba(57, 255, 20, 0.8))' }}
                                />
                            )}
                        </Box>

                        <Box className="achievement-toast__text">
                            <Typography
                                variant="subtitle2"
                                className="achievement-toast__label"
                                sx={{ color: '#39ff14', textShadow: '0 0 10px rgba(57, 255, 20, 0.6)' }}
                            >
                                ACHIEVEMENT UNLOCKED
                            </Typography>
                            <Typography
                                variant="h6"
                                className="achievement-toast__title"
                                sx={{ fontWeight: 600 }}
                            >
                                {title}
                            </Typography>
                            <Typography
                                variant="body2"
                                className="achievement-toast__description"
                                sx={{ color: 'text.secondary' }}
                            >
                                {description}
                            </Typography>
                            {pointsReward !== undefined && pointsReward > 0 && (
                                <Typography
                                    variant="caption"
                                    className="achievement-toast__points"
                                    sx={{ color: '#39ff14', fontWeight: 600, textShadow: '0 0 5px rgba(57, 255, 20, 0.5)' }}
                                >
                                    +{pointsReward} points
                                </Typography>
                            )}
                        </Box>
                    </Box>
                </Fade>
            </Box>
        </Slide>
    );
}
