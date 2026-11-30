export const nrequestMethods: Record<number, string> = {
    1: "GET",
    2: "POST",
}

export const nrequestTypes: Record<number, string> = {
    1: "JSON",
    2: "Form",
}

export interface ChannelDef {
    value: number
    label: string
    /** 显示通用 Webhook 请求方式/类型/请求头/请求体 */
    webhook?: boolean
    /** 显示 URL 字段 */
    url?: boolean
    /** 显示凭据/token 字段 */
    token?: boolean
    /** 显示目标字段（chat_id / topic / 收件人） */
    target?: boolean
    /** 显示附加 JSON 配置字段（SMTP） */
    extra?: boolean
    urlLabel?: string
    tokenLabel?: string
    targetLabel?: string
    extraLabel?: string
    urlHint?: string
    tokenHint?: string
    targetHint?: string
    extraHint?: string
}

export const notificationChannels: ChannelDef[] = [
    {
        value: 0,
        label: "自定义 Webhook",
        webhook: true,
        url: true,
        urlLabel: "URL",
    },
    {
        value: 1,
        label: "Telegram",
        token: true,
        target: true,
        tokenLabel: "Bot Token",
        targetLabel: "Chat ID",
        tokenHint: "机器人 Bot Token（不含 bot 前缀）",
        targetHint: "接收消息的聊天 ID",
    },
    {
        value: 2,
        label: "Bark",
        token: true,
        tokenLabel: "Device Key",
        tokenHint: "Bark 设备 Key",
    },
    {
        value: 3,
        label: "Ntfy",
        target: true,
        token: true,
        targetLabel: "Topic",
        tokenLabel: "Bearer Token",
        targetHint: "推送主题（topic）",
        tokenHint: "可选，私有主题的 Bearer 凭据",
    },
    {
        value: 4,
        label: "Gotify",
        url: true,
        token: true,
        urlLabel: "服务端地址",
        tokenLabel: "App Token",
        urlHint: "Gotify 服务地址，如 https://gotify.example.com",
    },
    {
        value: 5,
        label: "Server 酱",
        token: true,
        tokenLabel: "SendKey",
        tokenHint: "Server酱 SendKey",
    },
    {
        value: 6,
        label: "钉钉",
        url: true,
        urlLabel: "机器人 Webhook",
    },
    {
        value: 7,
        label: "飞书",
        url: true,
        urlLabel: "机器人 Webhook",
    },
    {
        value: 8,
        label: "企业微信",
        url: true,
        urlLabel: "机器人 Webhook",
    },
    {
        value: 9,
        label: "Discord",
        url: true,
        urlLabel: "Webhook URL",
    },
    {
        value: 10,
        label: "SMTP 邮件",
        token: true,
        target: true,
        extra: true,
        tokenLabel: "邮箱授权码 / 密码",
        targetLabel: "收件人",
        targetHint: "多个收件人用英文逗号分隔",
        extraLabel: "SMTP 配置（JSON）",
        extraHint: '{"host":"smtp.example.com","port":465,"username":"user@example.com","from":"user@example.com"}',
    },
]

export const channelByValue = (value?: number): ChannelDef =>
    notificationChannels.find((c) => c.value === (value ?? 0)) ??
    notificationChannels[0]
