import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export interface BodyMeasurement {
  id: string;
  user_id: string;
  weight_kg: number;
  height_cm: number | null;
  bmi: number | null;
  measured_at: string;
}

export const calculateBMI = (weightKg: number, heightCm: number): number => {
  const heightM = heightCm / 100;
  return Number((weightKg / (heightM * heightM)).toFixed(1));
};

export const getBMICategory = (bmi: number): { label: string; color: string } => {
  if (bmi < 18.5) return { label: "Nënpeshë", color: "text-warning" };
  if (bmi < 25) return { label: "Normal", color: "text-success" };
  if (bmi < 30) return { label: "Mbipeshë", color: "text-warning" };
  return { label: "Obez", color: "text-destructive" };
};

export const useMeasurements = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["measurements", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("body_measurements")
        .select("*")
        .eq("user_id", user.id)
        .order("measured_at", { ascending: false });
      if (error) throw error;
      return data as BodyMeasurement[];
    },
    enabled: !!user,
  });
};

export const useAddMeasurement = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      weightKg,
      heightCm,
    }: {
      weightKg: number;
      heightCm?: number;
    }) => {
      if (!user) throw new Error("Jo i kyçur");

      const bmi = heightCm ? calculateBMI(weightKg, heightCm) : null;

      const { data, error } = await supabase
        .from("body_measurements")
        .insert({
          user_id: user.id,
          weight_kg: weightKg,
          height_cm: heightCm || null,
          bmi,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["measurements"] });
      toast.success("Matja u ruajt me sukses!");
    },
    onError: (error) => {
      toast.error("Gabim: " + error.message);
    },
  });
};
