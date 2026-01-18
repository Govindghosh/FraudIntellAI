export const EVENT_TYPES = {
    USER_LOGGED_IN: 'user.logged_in',
    TRANSACTION_CREATED: 'transaction.created',
    DEVICE_LINKED: 'device.linked',
    WALLET_ADDED: 'wallet.added',
    CHAT_SENT: 'chat.sent'
} as const;

export type SystemEvent = typeof EVENT_TYPES[keyof typeof EVENT_TYPES];
