import {
  LineChart as RechartsLine,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { LineDataPoint } from '@/types/chart'

interface Props {
  data: LineDataPoint[]
}

export default function LineChart({ data }: Props) {
  return (
    <div data-testid="line-chart" className="chart-wrapper">
      <ResponsiveContainer width="100%" height={280}>
        <RechartsLine data={data} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis dataKey="name" stroke="#71717a" fontSize={12} />
          <YAxis stroke="#71717a" fontSize={12} />
          <Tooltip
            contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8 }}
            labelStyle={{ color: '#e4e4e7' }}
          />
          <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e' }} />
        </RechartsLine>
      </ResponsiveContainer>
    </div>
  )
}
