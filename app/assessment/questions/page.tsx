"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { PageLayout, PageHeader } from "@/components/layout/page-layout";

const questions = [
  {
    id: "q1",
    question: "What is your primary role?",
    options: [
      "Supply Chain Manager",
      "Procurement Specialist",
      "Sustainability Officer",
      "Logistics Coordinator",
      "Other",
    ],
  },
  {
    id: "q2",
    question: "How many years of experience do you have in supply chain?",
    options: [
      "Less than 1 year",
      "1-3 years",
      "4-7 years",
      "8+ years",
    ],
  },
  {
    id: "q3",
    question: "What area interests you most?",
    options: [
      "Sustainability and Environmental Impact",
      "Logistics and Transportation",
      "Procurement and Sourcing",
      "Risk Management",
      "Data Analytics",
    ],
  },
  {
    id: "q4",
    question: "What is your current learning goal?",
    options: [
      "Foundation knowledge",
      "Advanced skills",
      "Leadership development",
      "Specific certification",
    ],
  },
  {
    id: "q5",
    question: "How do you prefer to learn?",
    options: [
      "Structured pathways",
      "Individual courses",
      "Mix of both",
      "Personal learning plan",
    ],
  },
];

export default function AssessmentQuestionsPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [question.id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Submit assessment
      router.push("/assessment/results");
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const canProceed = answers[question.id] !== undefined;

  return (
    <PageLayout maxWidth="2xl">
      {/* Header */}
      <div className="mb-8">
        <PageHeader title="Skills Assessment" />
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} />
        </div>
      </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-heading">{question.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup
              value={answers[question.id] || ""}
              onValueChange={handleAnswer}
            >
              {question.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-neutral-50 cursor-pointer">
                  <RadioGroupItem value={option} id={`${question.id}-${index}`} />
                  <Label
                    htmlFor={`${question.id}-${index}`}
                    className="flex-1 cursor-pointer"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={handleBack} disabled={currentQuestion === 0}>
                Back
              </Button>
              <Button onClick={handleNext} disabled={!canProceed}>
                {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
              </Button>
            </div>
          </CardContent>
        </Card>
    </PageLayout>
  );
}

