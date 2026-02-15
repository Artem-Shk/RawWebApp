export interface LineDataPoint {
  name: string
  value: number
}

export interface BarDataPoint {
  name: string
  value: number
}

export interface PieDataPoint {
  name: string
  value: number
}

export interface LineApiResponse {
  data: LineDataPoint[]
}

export interface BarApiResponse {
  data: BarDataPoint[]
}

export interface PieApiResponse {
  data: PieDataPoint[]
}
