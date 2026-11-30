import { getAlertEvents } from "@/api/alert-event"
import { NotificationTab } from "@/components/notification-tab"
import { Badge } from "@/components/ui/badge"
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
import { ModelAlertEvent } from "@/types"
import { DateTime } from "luxon"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"
import useSWR from "swr"

const levelLabel: Record<string, string> = {
    incident: "触发",
    recovery: "恢复",
}

const statusLabel: Record<string, string> = {
    active: "告警中",
    resolved: "已恢复",
}

function formatTime(value?: string): string {
    if (!value) return "—"
    const dt = DateTime.fromISO(value)
    return dt.isValid ? dt.toFormat("yyyy-MM-dd HH:mm:ss") : value
}

export default function AlertEventPage() {
    const { t } = useTranslation()
    const [status, setStatus] = useState("")
    const [level, setLevel] = useState("")

    const { data, error, isLoading } = useSWR<ModelAlertEvent[]>(
        ["alert-event", status, level],
        () =>
            getAlertEvents({
                status: status || undefined,
                level: level || undefined,
            }),
    )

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
                            <SelectValue placeholder="状态：全部" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="">状态：全部</SelectItem>
                            <SelectItem value="active">告警中</SelectItem>
                            <SelectItem value="resolved">已恢复</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={level} onValueChange={setLevel}>
                        <SelectTrigger className="w-36">
                            <SelectValue placeholder="级别：全部" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="">级别：全部</SelectItem>
                            <SelectItem value="incident">触发</SelectItem>
                            <SelectItem value="recovery">恢复</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-sm">时间</TableHead>
                        <TableHead className="text-sm">级别</TableHead>
                        <TableHead className="text-sm">状态</TableHead>
                        <TableHead className="text-sm">服务器</TableHead>
                        <TableHead className="text-sm">规则 ID</TableHead>
                        <TableHead className="text-sm">消息</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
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
                                        {levelLabel[row.level] ?? row.level}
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
                                        {statusLabel[row.status] ?? row.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-xsm">
                                    {row.server_name || "—"}
                                </TableCell>
                                <TableCell className="text-xsm">
                                    {row.rule_id || "—"}
                                </TableCell>
                                <TableCell className="text-xsm max-w-md whitespace-normal break-words">
                                    {row.message || row.detail || "—"}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                {t("NoResults")}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    )
}
