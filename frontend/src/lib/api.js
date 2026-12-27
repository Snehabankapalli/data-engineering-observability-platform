import axios from 'axios'

const api = axios.create({ baseURL: '/api' })
const get = async (url, params) => (await api.get(url, { params })).data
const post = async (url, body) => (await api.post(url, body)).data

export const getDashboardOverview = () => get('/dashboard/overview')
export const getAnomalies = params => get('/anomalies', params)
export const resolveAnomaly = id => post(`/anomalies/${encodeURIComponent(id)}/resolve`)
export const getInsights = () => get('/insights')
export const getDbtRuns = limit => get('/dbt/runs', { limit })
export const getDbtFailures = () => get('/dbt/failures')
export const analyzeDbtRun = id => post(`/dbt/analyze/${encodeURIComponent(id)}`)
export const getWarehouseCosts = days => get('/snowflake/costs', { days })
export const getSlowQueries = async hours => {
  const rows = await get("/snowflake/slow-queries", { hours })
  return rows.map(row => ({ ...row, execution_time_ms: row.total_elapsed_time }))
}
export const analyzeQuery = body => post('/snowflake/analyze-query', body)
