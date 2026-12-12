import { useEffect, useState } from "react";

import { getInboxNotices } from "@/api/notification";
import type { NoticeInboxItem } from "@/types/notification";

import { NotificationItem } from "./NotificationItem";

export const NoticeNotificationList = () => {
  const [notices, setNotices] = useState<NoticeInboxItem[]>([]);

  useEffect(() => {
    getInboxNotices().then(setNotices).catch(console.error);
  }, []);

  return (
    <div>
      {notices.map(n => (
        <NotificationItem
          key={n.noticeId}
          notificationType="공지사항"
          title={n.title}
          content={n.content}
          elapsedTime={n.elapsedTime}
        />
      ))}
    </div>
  );
};
