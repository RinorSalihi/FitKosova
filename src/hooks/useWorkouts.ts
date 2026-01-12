import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export interface WorkoutPlan {
  id: string;
  name: string;
  name_sq: string;
  description: string | null;
  description_sq: string | null;
  goal: "weight_loss" | "muscle_gain" | "general_fitness";
  difficulty_level: number;
  duration_weeks: number;
  image_url: string | null;
  created_at: string;
}

export interface Exercise {
  id: string;
  workout_plan_id: string;
  name: string;
  name_sq: string;
  description: string | null;
  description_sq: string | null;
  sets: number;
  reps: number | null;
  duration_seconds: number | null;
  rest_seconds: number;
  day_number: number;
  order_index: number;
  image_url: string | null;
  created_at: string;
}

export interface UserWorkout {
  id: string;
  user_id: string;
  workout_plan_id: string | null;
  completed_at: string;
  duration_minutes: number | null;
  notes: string | null;
}

export const useWorkoutPlans = (goal?: "weight_loss" | "muscle_gain" | "general_fitness") => {
  return useQuery({
    queryKey: ["workout_plans", goal],
    queryFn: async () => {
      let query = supabase.from("workout_plans").select("*");
      if (goal) {
        query = query.eq("goal", goal);
      }
      const { data, error } = await query.order("difficulty_level");
      if (error) throw error;
      return data as WorkoutPlan[];
    },
  });
};

export const useWorkoutPlan = (id: string) => {
  return useQuery({
    queryKey: ["workout_plan", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("workout_plans")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as WorkoutPlan;
    },
    enabled: !!id,
  });
};

export const useExercises = (workoutPlanId: string, dayNumber?: number) => {
  return useQuery({
    queryKey: ["exercises", workoutPlanId, dayNumber],
    queryFn: async () => {
      let query = supabase
        .from("exercises")
        .select("*")
        .eq("workout_plan_id", workoutPlanId);
      if (dayNumber) {
        query = query.eq("day_number", dayNumber);
      }
      const { data, error } = await query.order("order_index");
      if (error) throw error;
      return data as Exercise[];
    },
    enabled: !!workoutPlanId,
  });
};

export const useUserWorkouts = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["user_workouts", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("user_workouts")
        .select("*, workout_plans(*)")
        .eq("user_id", user.id)
        .order("completed_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });
};

export const useCompleteWorkout = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      workoutPlanId,
      durationMinutes,
      exerciseIds,
    }: {
      workoutPlanId: string;
      durationMinutes: number;
      exerciseIds: string[];
    }) => {
      if (!user) throw new Error("Jo i kyçur");

      const { data: workout, error: workoutError } = await supabase
        .from("user_workouts")
        .insert({
          user_id: user.id,
          workout_plan_id: workoutPlanId,
          duration_minutes: durationMinutes,
        })
        .select()
        .single();

      if (workoutError) throw workoutError;

      if (exerciseIds.length > 0) {
        const completedExercises = exerciseIds.map((exerciseId) => ({
          user_workout_id: workout.id,
          exercise_id: exerciseId,
        }));

        const { error: exerciseError } = await supabase
          .from("completed_exercises")
          .insert(completedExercises);

        if (exerciseError) throw exerciseError;
      }

      return workout;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_workouts"] });
      toast.success("Stërvitja u përfundua me sukses! 💪");
    },
    onError: (error) => {
      toast.error("Gabim: " + error.message);
    },
  });
};
