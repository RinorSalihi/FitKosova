import { useState, useEffect } from "react";
import { useProfile, useUpdateProfile } from "@/hooks/useProfile";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Scale, Ruler, Target, Calendar, Loader2 } from "lucide-react";

const Profile = () => {
  const { user } = useAuth();
  const { data: profile, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();

  const [formData, setFormData] = useState({
    full_name: "",
    age: "",
    height_cm: "",
    weight_kg: "",
    gender: "" as "male" | "female" | "",
    fitness_goal: "" as "weight_loss" | "muscle_gain" | "general_fitness" | "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || "",
        age: profile.age?.toString() || "",
        height_cm: profile.height_cm?.toString() || "",
        weight_kg: profile.weight_kg?.toString() || "",
        gender: profile.gender || "",
        fitness_goal: profile.fitness_goal || "",
      });
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile.mutateAsync({
      full_name: formData.full_name || null,
      age: formData.age ? parseInt(formData.age) : null,
      height_cm: formData.height_cm ? parseFloat(formData.height_cm) : null,
      weight_kg: formData.weight_kg ? parseFloat(formData.weight_kg) : null,
      gender: formData.gender || null,
      fitness_goal: formData.fitness_goal || null,
    });
  };

  const goals = [
    { value: "weight_loss", label: "Humbje Peshe" },
    { value: "muscle_gain", label: "Rritje Muskujsh" },
    { value: "general_fitness", label: "Fitnes i Përgjithshëm" },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-12">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <User className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display mb-2">PROFILI IM</h1>
          <p className="text-muted-foreground">{user?.email}</p>
        </div>

        <Card variant="gradient">
          <CardHeader>
            <CardTitle>Informacionet e Profilit</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Emri i Plotë</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    className="pl-12"
                    placeholder="Emri juaj"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Gjinia</label>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant={formData.gender === "male" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => setFormData({ ...formData, gender: "male" })}
                    >
                      Mashkull
                    </Button>
                    <Button
                      type="button"
                      variant={formData.gender === "female" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => setFormData({ ...formData, gender: "female" })}
                    >
                      Femër
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Mosha</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="pl-12"
                      placeholder="25"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Gjatësia (cm)</label>
                  <div className="relative">
                    <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="number"
                      value={formData.height_cm}
                      onChange={(e) => setFormData({ ...formData, height_cm: e.target.value })}
                      className="pl-12"
                      placeholder="175"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Pesha (kg)</label>
                  <div className="relative">
                    <Scale className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="number"
                      value={formData.weight_kg}
                      onChange={(e) => setFormData({ ...formData, weight_kg: e.target.value })}
                      className="pl-12"
                      placeholder="70"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  <Target className="w-4 h-4 inline mr-2" />
                  Qëllimi i Fitnesit
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {goals.map((goal) => (
                    <Button
                      key={goal.value}
                      type="button"
                      variant={formData.fitness_goal === goal.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFormData({ ...formData, fitness_goal: goal.value as any })}
                    >
                      {goal.label}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                variant="energy"
                size="lg"
                className="w-full"
                disabled={updateProfile.isPending}
              >
                {updateProfile.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Ruaj Ndryshimet"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
