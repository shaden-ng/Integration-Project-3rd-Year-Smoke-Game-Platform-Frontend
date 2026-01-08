import { useState } from 'react';
import {
    Card,
    CardContent,
    Box,
    Typography,
    Chip,
} from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LockIcon from '@mui/icons-material/Lock';
import type { Achievement } from '../../model/Achievement';

interface AchievementCardProps {
    achievement: Achievement;
    isUnlocked?: boolean;
    unlockedAt?: string;
}

export function AchievementCard({
    achievement,
    isUnlocked = false,
    unlockedAt,
}: AchievementCardProps) {
    const [imageError, setImageError] = useState(false);

    return (
        <Card
            sx={{
                width: 300,
                height: 180,
                opacity: isUnlocked ? 1 : 0.7,
                clipPath: 'polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px))',
                background: 'linear-gradient(135deg, #14141f 0%, #1a1a2e 100%)',
                border: isUnlocked ? '1px solid rgba(57, 255, 20, 0.5)' : '1px solid rgba(0, 217, 255, 0.2)',
                boxShadow: isUnlocked
                    ? "0 4px 20px rgba(57, 255, 20, 0.2)"
                    : "0 4px 20px rgba(0, 0, 0, 0.5)",
                transition: 'all 0.3s ease-in-out',
                position: 'relative',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    border: isUnlocked ? '1px solid #39ff14' : '1px solid rgba(0, 217, 255, 0.4)',
                    boxShadow: isUnlocked
                        ? "0 6px 30px rgba(57, 255, 20, 0.4), 0 0 15px rgba(57, 255, 20, 0.3)"
                        : "0 6px 30px rgba(0, 0, 0, 0.7), 0 0 15px rgba(0, 217, 255, 0.2)",
                },
            }}
        >
            <CardContent>
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                    <Box
                        sx={{
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            bgcolor: isUnlocked ? '#1a1a2e' : 'rgba(75, 85, 99, 0.5)',
                            border: isUnlocked ? '2px solid #39ff14' : '2px solid rgba(156, 163, 175, 0.5)',
                            boxShadow: isUnlocked
                                ? "0 0 20px rgba(57, 255, 20, 0.5), inset 0 0 15px rgba(57, 255, 20, 0.2)"
                                : "0 0 10px rgba(0, 0, 0, 0.5)",
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            overflow: 'hidden',
                        }}
                    >
                        {isUnlocked && achievement.iconUrl && !imageError ? (
                            <img
                                src={achievement.iconUrl}
                                alt={achievement.name}
                                onError={() => setImageError(true)}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                }}
                            />
                        ) : isUnlocked ? (
                            <EmojiEventsIcon sx={{ fontSize: 40, color: '#39ff14', filter: "drop-shadow(0 0 5px rgba(57, 255, 20, 0.8))" }} />
                        ) : (
                            <LockIcon sx={{ fontSize: 40, color: '#9ca3af' }} />
                        )}
                    </Box>
                    <Box flex={1}>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                            {achievement.name}
                        </Typography>
                        <Chip
                            label={`${achievement.pointsReward} points`}
                            size="small"
                            color={isUnlocked ? 'success' : 'default'}
                        />
                    </Box>
                </Box>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1, minHeight: 40 }}
                >
                    {achievement.description}
                </Typography>

                {isUnlocked && unlockedAt && (
                    <Typography variant="caption" color="success.main">
                        Unlocked: {new Date(unlockedAt).toLocaleDateString()}
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
}