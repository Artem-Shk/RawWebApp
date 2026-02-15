import { PieChart as RechartsPie, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import type { PieDataPoint } from '@/types/chart'

const COLORS = ['#22c55e', '#3b82f6', '#eab308', '#ef4444']

interface Props {
  data: PieDataPoint[]
}

export default function PieChart({ data }: Props) {
  return (
    <div data-testid="pie-chart" className="chart-wrapper">
      <ResponsiveContainer width="100%" height={280}>
        <RechartsPie>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
            label={({ name }) => name}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8 }}
          />
          <Legend />
        </RechartsPie>
      </ResponsiveContainer>
    </div>
  )
}
