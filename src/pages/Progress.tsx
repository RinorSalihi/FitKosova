import { useUserWorkouts } from "@/hooks/useWorkouts";
import { useMeasurements, getBMICategory } from "@/hooks/useMeasurements";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Dumbbell, TrendingUp, Calendar, Flame } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const Progress = () => {
  const { data: workouts } = useUserWorkouts();
  const { data: measurements } = useMeasurements();

  const totalWorkouts = workouts?.length || 0;
  const totalMinutes = workouts?.reduce((acc, w) => acc + (w.duration_minutes || 0), 0) || 0;
  const thisWeekWorkouts = workouts?.filter((w) => {
    const date = new Date(w.completed_at);
    const now = new Date();
    const weekAgo = new Date(now.setDate(now.getDate() - 7));
    return date >= weekAgo;
  }).length || 0;

  const bmiData = measurements
    ?.slice(0, 10)
    .reverse()
    .map((m) => ({
      date: new Date(m.measured_at).toLocaleDateString("sq-AL", { month: "short", day: "numeric" }),
      bmi: m.bmi,
      weight: m.weight_kg,
    })) || [];

  const workoutsByWeek = workouts?.reduce((acc, w) => {
    const week = new Date(w.completed_at).toLocaleDateString("sq-AL", { month: "short", day: "numeric" });
    acc[week] = (acc[week] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  const workoutChartData = Object.entries(workoutsByWeek)
    .slice(-7)
    .map(([date, count]) => ({ date, count }));

  const latestBMI = measurements?.[0]?.bmi;
  const bmiCategory = latestBMI ? getBMICategory(latestBMI) : null;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display mb-4">PROGRESI IM</h1>
          <p className="text-muted-foreground">Ndiq udhëtimin tënd drejt fitnesit</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card variant="gradient">
            <CardContent className="p-6 text-center">
              <Dumbbell className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-display text-gradient">{totalWorkouts}</div>
              <div className="text-sm text-muted-foreground">Stërvitje Totale</div>
            </CardContent>
          </Card>

          <Card variant="gradient">
            <CardContent className="p-6 text-center">
              <Flame className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <div className="text-3xl font-display text-gradient">{totalMinutes}</div>
              <div className="text-sm text-muted-foreground">Minuta Totale</div>
            </CardContent>
          </Card>

          <Card variant="gradient">
            <CardContent className="p-6 text-center">
              <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-display text-gradient">{thisWeekWorkouts}</div>
              <div className="text-sm text-muted-foreground">Këtë Javë</div>
            </CardContent>
          </Card>

          <Card variant="glow">
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className={`text-3xl font-display ${bmiCategory?.color || "text-foreground"}`}>
                {latestBMI?.toFixed(1) || "-"}
              </div>
              <div className="text-sm text-muted-foreground">BMI Aktual</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card variant="gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Stërvitjet e Përfunduara
              </CardTitle>
            </CardHeader>
            <CardContent>
              {workoutChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={workoutChartData}>
                    <defs>
                      <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(168 76% 42%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(168 76% 42%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" stroke="hsl(220 10% 55%)" fontSize={12} />
                    <YAxis stroke="hsl(220 10% 55%)" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(220 18% 10%)",
                        border: "1px solid hsl(220 14% 18%)",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="count"
                      stroke="hsl(168 76% 42%)"
                      fill="url(#colorCount)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[250px] flex items-center justify-center text-muted-foreground">
                  Filloni stërvitjen për të parë statistikat
                </div>
              )}
            </CardContent>
          </Card>

          <Card variant="gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Ndryshimi i BMI
              </CardTitle>
            </CardHeader>
            <CardContent>
              {bmiData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={bmiData}>
                    <XAxis dataKey="date" stroke="hsl(220 10% 55%)" fontSize={12} />
                    <YAxis stroke="hsl(220 10% 55%)" fontSize={12} domain={["auto", "auto"]} />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(220 18% 10%)",
                        border: "1px solid hsl(220 14% 18%)",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="bmi"
                      stroke="hsl(168 76% 42%)"
                      strokeWidth={2}
                      dot={{ fill: "hsl(168 76% 42%)" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[250px] flex items-center justify-center text-muted-foreground">
                  Shtoni matje për të parë grafikun
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {workouts && workouts.length > 0 && (
          <Card variant="gradient" className="mt-6">
            <CardHeader>
              <CardTitle>Stërvitjet e Fundit</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {workouts.slice(0, 5).map((w: any) => (
                  <div
                    key={w.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Dumbbell className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">
                          {w.workout_plans?.name_sq || "Stërvitje"}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {w.duration_minutes} minuta
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(w.completed_at).toLocaleDateString("sq-AL")}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Progress;
