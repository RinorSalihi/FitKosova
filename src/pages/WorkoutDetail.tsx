import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useWorkoutPlan, useExercises, useCompleteWorkout } from "@/hooks/useWorkouts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Clock, Repeat, Timer, Check, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const WorkoutDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: plan, isLoading: planLoading } = useWorkoutPlan(id || "");
  const [selectedDay, setSelectedDay] = useState(1);
  const { data: exercises, isLoading: exercisesLoading } = useExercises(id || "", selectedDay);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());
  const [startTime] = useState(Date.now());
  const completeWorkout = useCompleteWorkout();

  const toggleExercise = (exerciseId: string) => {
    const newSet = new Set(completedExercises);
    if (newSet.has(exerciseId)) {
      newSet.delete(exerciseId);
    } else {
      newSet.add(exerciseId);
    }
    setCompletedExercises(newSet);
  };

  const handleComplete = async () => {
    if (!id || completedExercises.size === 0) return;
    const durationMinutes = Math.round((Date.now() - startTime) / 60000);
    await completeWorkout.mutateAsync({
      workoutPlanId: id,
      durationMinutes,
      exerciseIds: Array.from(completedExercises),
    });
    navigate("/progress");
  };

  const days = exercises
    ? [...new Set(exercises.map((e) => e.day_number))].sort()
    : [1, 2];

  if (planLoading) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Skeleton className="h-10 w-48 mb-6" />
          <Skeleton className="h-6 w-full mb-4" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6 gap-2">
          <ArrowLeft className="w-4 h-4" />
          Kthehu
        </Button>

        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-display mb-4">{plan?.name_sq}</h1>
          <p className="text-muted-foreground text-lg">{plan?.description_sq}</p>
        </div>

        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {[1, 2, 3].map((day) => (
            <Button
              key={day}
              variant={selectedDay === day ? "default" : "outline"}
              onClick={() => {
                setSelectedDay(day);
                setCompletedExercises(new Set());
              }}
            >
              Dita {day}
            </Button>
          ))}
        </div>

        {exercisesLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {exercises?.map((exercise) => (
              <Card
                key={exercise.id}
                variant={completedExercises.has(exercise.id) ? "glow" : "gradient"}
                className={`transition-all duration-300 ${
                  completedExercises.has(exercise.id) ? "border-primary" : ""
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={completedExercises.has(exercise.id)}
                      onCheckedChange={() => toggleExercise(exercise.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-display mb-2">{exercise.name_sq}</h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        {exercise.description_sq}
                      </p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Repeat className="w-4 h-4 text-primary" />
                          <span>{exercise.sets} seri</span>
                        </div>
                        {exercise.reps && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Check className="w-4 h-4 text-primary" />
                            <span>{exercise.reps} përsëritje</span>
                          </div>
                        )}
                        {exercise.duration_seconds && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Timer className="w-4 h-4 text-primary" />
                            <span>{exercise.duration_seconds}s</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4 text-primary" />
                          <span>{exercise.rest_seconds}s pushim</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {exercises && exercises.length > 0 && (
          <div className="mt-8 flex justify-center">
            <Button
              variant="hero"
              size="xl"
              onClick={handleComplete}
              disabled={completedExercises.size === 0 || completeWorkout.isPending}
            >
              {completeWorkout.isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Përfundo Stërvitjen ({completedExercises.size}/{exercises.length})
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkoutDetail;
