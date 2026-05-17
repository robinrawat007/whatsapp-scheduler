export type MessageStatus = 'pending' | 'sent' | 'failed';

export interface ScheduledMessage {
  id: string;
  phone: string;
  message: string;
  scheduled_at: string;
  status: MessageStatus;
  error_message: string | null;
  retry_count: number;
  wa_message_id: string | null;
  sent_at: string | null;
  created_at: string;
}
