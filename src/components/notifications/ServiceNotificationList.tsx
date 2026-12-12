import { useEffect, useState } from "react";

import { getInboxNotifications, readNotification } from "@/api/notification";
import type { NotificationItem as Notification } from "@/types/notification";

import { NotificationItem } from "./NotificationItem";

export const ServiceNotificationList = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    getInboxNotifications().then(setNotifications).catch(console.error);
  }, []);

  return (
    <div>
      {notifications.map(n => (
        <NotificationItem
          key={n.notificationId}
          notificationType={n.type}
          body={n.body}
          elapsedTime={n.elapsedTime}
          isRead={n.isRead}
          url={n.url}
          onRead={() =>
            readNotification(n.notificationId).catch(console.error)
          }
        />
      ))}
    </div>
  );
};
