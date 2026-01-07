"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BenchmarkTopic } from "@/lib/mock-data";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface BenchmarkViewProps {
  topics: BenchmarkTopic[];
}

export function BenchmarkView({ topics }: BenchmarkViewProps) {
  const [selectedTopic, setSelectedTopic] = useState<BenchmarkTopic>(topics[0]);

  // Transform data for recharts
  const chartData = selectedTopic.data.map((item) => ({
    category: item.category,
    "Your Score": item.userScore,
    "School Average": item.schoolAverage,
    fullMark: 100,
  }));

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-heading font-semibold mb-2">{selectedTopic.name}</h2>
        <p className="text-muted-foreground">
          Select your topic to see how you compare against school average standards
        </p>
      </div>

      {/* Topic Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {topics.map((topic) => (
          <button
            key={topic.id}
            onClick={() => setSelectedTopic(topic)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTopic.id === topic.id
                ? "bg-primary text-white"
                : "bg-neutral-100 text-foreground hover:bg-neutral-200"
            }`}
          >
            {topic.name}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Assessment Results</CardTitle>
          <CardDescription>
            Your performance compared to school average standards
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={chartData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis
                  dataKey="category"
                  tick={{ fill: "#374151", fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: "#9ca3af", fontSize: 10 }}
                />
                <Radar
                  name="Your Score"
                  dataKey="Your Score"
                  stroke="#158FDD"
                  fill="#158FDD"
                  fillOpacity={0.6}
                />
                <Radar
                  name="School Average"
                  dataKey="School Average"
                  stroke="#9ca3af"
                  fill="#9ca3af"
                  fillOpacity={0.3}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Score breakdown */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
            {selectedTopic.data.map((item) => {
              const difference = item.userScore - item.schoolAverage;
              const isAboveAverage = difference > 0;
              
              return (
                <div key={item.category} className="text-center p-3 rounded-lg bg-neutral-50">
                  <div className="text-xs text-muted-foreground mb-1">{item.category}</div>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="text-2xl font-bold text-primary">{item.userScore}%</div>
                    {difference !== 0 && (
                      <span className={`text-xs font-medium ${isAboveAverage ? "text-green-600" : "text-red-600"}`}>
                        {isAboveAverage ? "+" : ""}{difference}%
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Avg: {item.schoolAverage}%
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
