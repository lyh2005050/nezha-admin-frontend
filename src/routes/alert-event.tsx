import { swrFetcher } from "@/api/api"
import { getAlertEvents } from "@/api/alert-event"
import { NotificationTab } from "@/components/notification-tab"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { ModelAlertEvent, ModelAlertRule } from "@/types"
import { DateTime } from "luxon"
import { useEffect, useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"
import useSWR from "swr"

function formatTime(value?: string): string {
    if (!value) return "—"
    const dt = DateTime.fromISO(value)
    return dt.isValid ? dt.toFormat("yyyy-MM-dd HH:mm:ss") : value
}

export default function AlertEventPage() {
    const { t } = useTranslation()
    const [status, setStatus] = useState("")
    const [level, setLevel] = useState("")
    const [ruleId, setRuleId] = useState("")
    const [serverId, setServerId] = useState("")

    const ruleIdNum = ruleId.trim() === "" ? undefined : Number(ruleId)
    const serverIdNum = serverId.trim() === "" ? undefined : Number(serverId)

    const { data, error, isLoading } = useSWR<ModelAlertEvent[]>(
        ["alert-event", status, level, ruleId, serverId],
        () =>
            getAlertEvents({
                status: status || undefined,
                level: level || undefined,
                rule_id: ruleIdNum,
                server_id: serverIdNum,
            }),
    )

    // 规则列表用于把 rule_id 映射成规则名展示。
    const { data: rules } = useSWR<ModelAlertRule[]>(
        "/api/v1/alert-rule",
        swrFetcher,
    )
    const ruleNameOf = useMemo(() => {
        const map = new Map<number, string>()
        rules?.forEach((r) => map.set(r.id, r.name))
        return map
    }, [rules])

    useEffect(() => {
        if (error)
            toast(t("Error"), {
                description: t("Results.ErrorFetchingResource", {
                    error: error.message,
                }),
            })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error])

    const events = data ?? []

    return (
        <div className="px-3">
            <div className="flex mt-6 mb-4 gap-3 flex-wrap items-center">
                <NotificationTab className="flex-1 mr-4 sm:max-w-[40%]" />
                <div className="flex gap-2 ml-auto flex-wrap">
                    <Select value={status} onValueChange={setStatus}>
                        <SelectTrigger className="w-36">
                            <SelectValue
                                placeholder={t("FilterStatus", {
                                    defaultValue: "状态：全部",
                                })}
                            />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="">
                                {t("FilterStatus", {
                                    defaultValue: "状态：全部",
                                })}
                            </SelectItem>
                            <SelectItem value="active">
                                {t("StatusActive", { defaultValue: "告警中" })}
                            </SelectItem>
                            <SelectItem value="resolved">
                                {t("StatusResolved", {
                                    defaultValue: "已恢复",
                                })}
                            </SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={level} onValueChange={setLevel}>
                        <SelectTrigger className="w-36">
                            <SelectValue
                                placeholder={t("FilterLevel", {
                                    defaultValue: "级别：全部",
                                })}
                            />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="">
                                {t("FilterLevel", {
                                    defaultValue: "级别：全部",
                                })}
                            </SelectItem>
                            <SelectItem value="incident">
                                {t("LevelIncident", { defaultValue: "触发" })}
                            </SelectItem>
                            <SelectItem value="recovery">
                                {t("LevelRecovery", { defaultValue: "恢复" })}
                            </SelectItem>
                        </SelectContent>
                    </Select>
                    <Input
                        className="w-28"
                        placeholder={t("FilterRule", { defaultValue: "规则 ID" })}
                        inputMode="numeric"
                        value={ruleId}
                        onChange={(e) => setRuleId(e.target.value)}
                    />
                    <Input
                        className="w-28"
                        placeholder={t("FilterServer", {
                            defaultValue: "服务器 ID",
                        })}
                        inputMode="numeric"
                        value={serverId}
                        onChange={(e) => setServerId(e.target.value)}
                    />
                </div>
            </div>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-sm">
                            {t("Time", { defaultValue: "时间" })}
                        </TableHead>
                        <TableHead className="text-sm">
                            {t("Level", { defaultValue: "级别" })}
                        </TableHead>
                        <TableHead className="text-sm">
                            {t("Status", { defaultValue: "状态" })}
                        </TableHead>
                        <TableHead className="text-sm">
                            {t("Server", { defaultValue: "服务器" })}
                        </TableHead>
                        <TableHead className="text-sm">
                            {t("Rule", { defaultValue: "规则" })}
                        </TableHead>
                        <TableHead className="text-sm">
                            {t("Message", { defaultValue: "消息" })}
                        </TableHead>
                        <TableHead className="text-sm">
                            {t("ResolvedAt", { defaultValue: "恢复时间" })}
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                        <TableRow>
                            <TableCell colSpan={7} className="h-24 text-center">
                                {t("Loading")}...
                            </TableCell>
                        </TableRow>
                    ) : events.length ? (
                        events.map((row) => (
                            <TableRow key={row.id}>
                                <TableCell className="text-xsm whitespace-nowrap">
                                    {formatTime(row.created_at)}
                                </TableCell>
                                <TableCell className="text-xsm">
                                    <Badge
                                        variant={
                                            row.level === "incident"
                                                ? "destructive"
                                                : "secondary"
                                        }
                                    >
                                        {row.level === "incident"
                                            ? t("LevelIncident", {
                                                  defaultValue: "触发",
                                              })
                                            : t("LevelRecovery", {
                                                  defaultValue: "恢复",
                                              })}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-xsm">
                                    <Badge
                                        variant={
                                            row.status === "active"
                                                ? "destructive"
                                                : "secondary"
                                        }
                                    >
                                        {row.status === "active"
                                            ? t("StatusActive", {
                                                  defaultValue: "告警中",
                                              })
                                            : t("StatusResolved", {
                                                  defaultValue: "已恢复",
                                              })}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-xsm">
                                    {row.server_name || "—"}
                                </TableCell>
                                <TableCell className="text-xsm whitespace-nowrap">
                                    {row.rule_id
                                        ? `${ruleNameOf.get(row.rule_id) ?? "—"} #${row.rule_id}`
                                        : "—"}
                                </TableCell>
                                <TableCell className="text-xsm max-w-md whitespace-normal break-words">
                                    <div>{row.message || "—"}</div>
                                    {row.detail && (
                                        <div className="text-xs opacity-60 whitespace-normal break-words">
                                            {row.detail}
                                        </div>
                                    )}
                                </TableCell>
                                <TableCell className="text-xsm whitespace-nowrap">
                                    {formatTime(row.resolved_at)}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={7} className="h-24 text-center">
                                {t("NoResults")}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    )
}
