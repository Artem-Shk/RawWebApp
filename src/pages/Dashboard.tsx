import { useCallback, useEffect, useState } from 'react'
import { fetchLineData, fetchBarData, fetchPieData } from '@/api/client'
import LineChart from '@/components/LineChart'
import BarChart from '@/components/BarChart'
import PieChart from '@/components/PieChart'
import type { LineDataPoint, BarDataPoint, PieDataPoint } from '@/types/chart'

export default function Dashboard() {
  const [lineData, setLineData] = useState<LineDataPoint[] | null>(null)
  const [barData, setBarData] = useState<BarDataPoint[] | null>(null)
  const [pieData, setPieData] = useState<PieDataPoint[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refetch = useCallback(() => {
    Promise.all([fetchLineData(), fetchBarData(), fetchPieData()])
      .then(([line, bar, pie]) => {
        setLineData(line.data)
        setBarData(bar.data)
        setPieData(pie.data)
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Ошибка загрузки'))
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    Promise.all([fetchLineData(), fetchBarData(), fetchPieData()])
      .then(([line, bar, pie]) => {
        if (!cancelled) {
          setLineData(line.data)
          setBarData(bar.data)
          setPieData(pie.data)
        }
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Ошибка загрузки')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [])

  // Обновление в реальном времени каждые 3 секунды (после первой загрузки)
  useEffect(() => {
    if (error || !lineData) return
    const interval = setInterval(refetch, 3000)
    return () => clearInterval(interval)
  }, [error, lineData, refetch])

  if (loading) {
    return (
      <div data-testid="dashboard-loading" className="dashboard-loading">
        Загрузка…
      </div>
    )
  }

  if (error) {
    return (
      <div data-testid="dashboard-error" className="dashboard-error">
        {error}
      </div>
    )
  }

  return (
    <main data-testid="dashboard" className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
      </header>
      <section className="dashboard-charts">
        {lineData && (
          <article data-testid="dashboard-line-chart" className="chart-card">
            <h2>Линейный график</h2>
            <LineChart data={lineData} />
          </article>
        )}
        {barData && (
          <article data-testid="dashboard-bar-chart" className="chart-card">
            <h2>Столбчатый график</h2>
            <BarChart data={barData} />
          </article>
        )}
        {pieData && (
          <article data-testid="dashboard-pie-chart" className="chart-card">
            <h2>Круговой график</h2>
            <PieChart data={pieData} />
          </article>
        )}
      </section>
    </main>
  )
}
