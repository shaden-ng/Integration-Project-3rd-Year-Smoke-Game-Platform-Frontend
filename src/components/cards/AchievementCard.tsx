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
                opacity: isUnlocked ? 1 : 0.6,
                transition: 'transform 0.2s, box-shadow 0.2s',
                position: 'relative',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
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
                            bgcolor: isUnlocked ? 'warning.main' : 'grey.400',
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
                            <EmojiEventsIcon sx={{ fontSize: 40, color: 'white' }} />
                        ) : (
                            <LockIcon sx={{ fontSize: 40, color: 'white' }} />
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