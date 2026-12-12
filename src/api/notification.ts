import type { NoticeInboxItem, NotificationItem } from "@/types/notification";

import api from "./axios";
import type { ApiResponse } from "./types";

export const getInboxNotifications = async () => {
  const res = await api.get<ApiResponse<NotificationItem[]>>(
    "/api/users/me/inbox/notifications",
  );
  return res.data.data;
};

export const getInboxNotices = async () => {
  const res = await api.get<ApiResponse<{ notices: NoticeInboxItem[] }>>(
    "/api/users/me/inbox/notices",
  );
  return res.data.data.notices;
};

export const readNotification = (notificationId: number) =>
  api.patch(`/api/users/me/inbox/notifications/${notificationId}/read`);
