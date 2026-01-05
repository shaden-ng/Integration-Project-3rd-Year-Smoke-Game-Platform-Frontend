import { useEffect, useRef } from 'react';
import { useUnreadNotifications } from '../hooks/useNotification';
import { useAchievementToast } from '../context/AchievementToastContext';
import { useSecurity } from '../hooks/useSecurity';

const SHOWN_ACHIEVEMENTS_KEY = 'shown_achievement_notifications';

export function AchievementToastMonitor() {
    const { loggedInUser } = useSecurity();
    const { data: unreadNotifications = [] } = useUnreadNotifications(loggedInUser?.id);
    const { showToast } = useAchievementToast();
    const shownAchievementsRef = useRef<Set<string>>(new Set());

    useEffect(() => {
        try {
            const stored = localStorage.getItem(SHOWN_ACHIEVEMENTS_KEY);
            if (stored) {
                shownAchievementsRef.current = new Set(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Failed to load shown achievements:', error);
        }
    }, []);

    useEffect(() => {
        const achievementNotifications = unreadNotifications.filter(
            (notification) => notification.type === 'NEW_ACHIEVEMENT'
        );

        achievementNotifications.forEach((notification) => {

            if (!shownAchievementsRef.current.has(notification.id)) {
                showToast({
                    id: notification.id,
                    title: notification.title,
                    description: notification.description,
                    pointsReward: 0,
                });

                shownAchievementsRef.current.add(notification.id);

                try {
                    localStorage.setItem(
                        SHOWN_ACHIEVEMENTS_KEY,
                        JSON.stringify(Array.from(shownAchievementsRef.current))
                    );
                } catch (error) {
                    console.error('Failed to save shown achievements:', error);
                }
            }
        });
    }, [unreadNotifications, showToast]);

    return null;
}