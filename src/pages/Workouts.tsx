import { useState } from "react";
import { Link } from "react-router-dom";
import { useWorkoutPlans } from "@/hooks/useWorkouts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Flame, Heart, Clock, Star, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const goalLabels = {
  weight_loss: { label: "Humbje Peshe", icon: Flame, color: "text-orange-500" },
  muscle_gain: { label: "Rritje Muskujsh", icon: Dumbbell, color: "text-primary" },
  general_fitness: { label: "Fitnes i Përgjithshëm", icon: Heart, color: "text-pink-500" },
};

const Workouts = () => {
  const [selectedGoal, setSelectedGoal] = useState<"weight_loss" | "muscle_gain" | "general_fitness" | undefined>();
  const { data: plans, isLoading } = useWorkoutPlans(selectedGoal);

  const goals = [
    { value: undefined, label: "Të gjitha" },
    { value: "weight_loss" as const, label: "Humbje Peshe" },
    { value: "muscle_gain" as const, label: "Rritje Muskujsh" },
    { value: "general_fitness" as const, label: "Fitnes" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display mb-4">PLANET E STËRVITJES</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Zgjidhni planin e duhur sipas qëllimit tuaj të fitnesit
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {goals.map((goal) => (
            <Button
              key={goal.label}
              variant={selectedGoal === goal.value ? "default" : "outline"}
              onClick={() => setSelectedGoal(goal.value)}
            >
              {goal.label}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} variant="gradient">
                <CardHeader>
                  <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans?.map((plan) => {
              const goalInfo = goalLabels[plan.goal];
              const GoalIcon = goalInfo.icon;

              return (
                <Link key={plan.id} to={`/workout/${plan.id}`}>
                  <Card
                    variant="gradient"
                    className="h-full hover:border-primary/50 hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <div className={`flex items-center gap-2 ${goalInfo.color}`}>
                          <GoalIcon className="w-5 h-5" />
                          <span className="text-sm font-medium">{goalInfo.label}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: plan.difficulty_level }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                          ))}
                        </div>
                      </div>
                      <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                        {plan.name_sq}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{plan.description_sq}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{plan.duration_weeks} javë</span>
                        </div>
                        <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Workouts;
