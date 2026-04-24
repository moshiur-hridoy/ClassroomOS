"use client";

import * as React from "react";
import { 
  Building2, 
  Users2, 
  ClipboardList, 
  TrendingUp, 
  ArrowUpRight,
  Clock,
  ChevronRight,
  MoreHorizontal
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/registry/new-york-v4/ui/button";
import { Separator } from "@/registry/new-york-v4/ui/separator";
import { Badge } from "@/registry/new-york-v4/ui/badge";
import { DashboardStatCard } from "@/components/dashboard-stats";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/new-york-v4/ui/card";

export default function DashboardPage() {
  return (
    <div className="flex h-full w-full flex-col p-6 space-y-8">
      {/* Header Section */}
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Welcome back, here's what's happening with your classrooms today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="hidden sm:flex">
            Download Report
          </Button>
          <Button size="sm">
            <TrendingUp className="mr-2 h-4 w-4" /> Real-time Stats
          </Button>
        </div>
      </div>

      <Separator />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardStatCard
          title="Active Batches"
          value="12"
          description="Across all branches"
          icon={Building2}
          trend={{ value: "2", positive: true }}
        />
        <DashboardStatCard
          title="Total Students"
          value="342"
          description="Currently enrolled"
          icon={Users2}
          trend={{ value: "12%", positive: true }}
        />
        <DashboardStatCard
          title="Daily Attendance"
          value="94.2%"
          description="Average this week"
          icon={ClipboardList}
          trend={{ value: "2.1%", positive: true }}
        />
        <DashboardStatCard
          title="Revenue"
          value="$12,450"
          description="Net this month"
          icon={ArrowUpRight}
          trend={{ value: "4%", positive: true }}
        />
      </div>

      {/* Main Content Area */}
      <div className="grid gap-6 md:grid-cols-7 lg:grid-cols-7">
        {/* Left Column - Batch Progress */}
        <Card className="md:col-span-4 lg:col-span-4 rounded-xl shadow-sm border">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-0.5">
              <CardTitle className="text-xl font-bold">Batch Progress</CardTitle>
              <CardDescription>Overview of active classroom cycles</CardDescription>
            </div>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: "IELTS Premium", code: "BT-24-01", progress: 75, status: "On Track" },
                { name: "Spoken English", code: "BT-24-05", progress: 30, status: "Starting" },
                { name: "TOEFL Fast Track", code: "BT-24-09", progress: 95, status: "Finishing" },
                { name: "GRE Advanced", code: "BT-24-12", progress: 55, status: "On Track" },
              ].map((batch) => (
                <div key={batch.code} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="text-sm font-semibold">{batch.name}</div>
                      <div className="text-xs text-muted-foreground">{batch.code}</div>
                    </div>
                    <Badge variant={batch.progress > 90 ? "default" : "secondary"}>
                      {batch.status}
                    </Badge>
                  </div>
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div 
                      className="h-full bg-primary transition-all duration-500 ease-in-out" 
                      style={{ width: `${batch.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6" asChild>
              <Link href="/batches">View All Batches <ChevronRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        {/* Right Column - Recent Activity */}
        <Card className="md:col-span-3 lg:col-span-3 rounded-xl shadow-sm border">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Recent Activity</CardTitle>
            <CardDescription>Latest events from branches</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {[
                { event: "Attendance Marked", user: "John Doe", time: "2 mins ago", icon: Clock },
                { event: "New Enrollment", user: "BT-24-05", time: "1 hour ago", icon: Users2 },
                { event: "Batch Completed", user: "TOEFL Express", time: "3 hours ago", icon: TrendingUp },
                { event: "Room Assigned", user: "Room 302", time: "5 hours ago", icon: Building2 },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="bg-primary/10 rounded-full p-2 mt-0.5">
                    <activity.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{activity.event}</p>
                    <p className="text-xs text-muted-foreground">{activity.user} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
