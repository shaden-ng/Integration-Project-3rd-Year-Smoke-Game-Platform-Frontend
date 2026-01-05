import { useEffect, useRef } from 'react';
import { useUnreadNotifications } from '../hooks/useNotification';
import { useAchievementToast } from '../context/AchievementToastContext';
import { useSecurity } from '../hooks/useSecurity';

export function AchievementToastMonitor() {
    const { loggedInUser } = useSecurity();
    const { data: unreadNotifications = [] } = useUnreadNotifications(loggedInUser?.id);
    const { showToast } = useAchievementToast();
    const previousNotificationIds = useRef<Set<string>>(new Set());

    useEffect(() => {
        const achievementNotifications = unreadNotifications.filter(
            (notification) => notification.type === 'NEW_ACHIEVEMENT'
        );

        achievementNotifications.forEach((notification) => {
            if (!previousNotificationIds.current.has(notification.id)) {
                showToast({
                    id: notification.id,
                    title: notification.title,
                    description: notification.description,
                    pointsReward: 0,
                });
                previousNotificationIds.current.add(notification.id);
            }
        });

        const currentNotificationIds = new Set(
            unreadNotifications.map((n) => n.id)
        );

        previousNotificationIds.current.forEach((id) => {
            if (!currentNotificationIds.has(id)) {
                previousNotificationIds.current.delete(id);
            }
        });
    }, [unreadNotifications, showToast]);

    return null;
}
