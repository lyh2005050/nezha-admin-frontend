import i18n from "@/lib/i18n"

export const triggerModes: Record<number, string> = {
    0: i18n.t("Always"),
    1: i18n.t("Once"),
}

// 规则间组合逻辑：0=AND（全部满足才通过）1=OR（任一满足即通过）
export const logicOps: Record<number, string> = {
    0: i18n.t("LogicOpAnd"),
    1: i18n.t("LogicOpOr"),
}
