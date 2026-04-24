"use client"

import * as React from "react"
import { LucideIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/new-york-v4/ui/card"

interface DashboardStatsProps {
  title: string
  value: string | number
  description: string
  icon: LucideIcon
  trend?: {
    value: string
    positive: boolean
  }
}

export function DashboardStatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
}: DashboardStatsProps) {
  return (
    <Card className="rounded-xl border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="bg-muted/50 rounded-md p-1.5">
            <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">
          {trend && (
            <span className={trend.positive ? "text-green-600 mr-1" : "text-red-600 mr-1"}>
              {trend.positive ? "+" : "-"}{trend.value}
            </span>
          )}
          {description}
        </p>
      </CardContent>
    </Card>
  )
}
