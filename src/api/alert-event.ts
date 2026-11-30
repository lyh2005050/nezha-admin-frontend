import { ModelAlertEvent } from "@/types"

import { FetcherMethod, fetcher } from "./api"

export interface AlertEventQuery {
    status?: string
    level?: string
    rule_id?: number
    server_id?: number
}

export const getAlertEvents = async (
    params?: AlertEventQuery,
): Promise<ModelAlertEvent[]> => {
    return fetcher<ModelAlertEvent[]>(FetcherMethod.GET, "/api/v1/alert-event", params)
}
