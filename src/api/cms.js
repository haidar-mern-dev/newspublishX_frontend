import { endPoints } from "./endpoints"
import { getApiCallSafe } from "./methods"

export const getServerList = async (errorHandler = null) => {
    const response = await getApiCallSafe(endPoints.cmsDashboard.getCmsServerList, {}, false, errorHandler)
    return response
}


export const getCmsDashboard = async (params, errorHandler = null) => {
    const response = await getApiCallSafe(endPoints.cmsDashboard.getCmsDashboard, params, true, errorHandler)
    return response
}