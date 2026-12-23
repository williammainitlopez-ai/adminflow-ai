export type NotificationChannel = "in_app" | "email";

export interface NotificationMessage {
  recipientId: string;
  title: string;
  body: string;
  /** Page to open from the notification, such as "/tasks". */
  href?: string;
}

/** Each channel will provide one of these. None are built yet. */
export interface NotificationSender {
  channel: NotificationChannel;
  send(message: NotificationMessage): Promise<void>;
}
