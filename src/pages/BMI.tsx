import { useState } from "react";
import { useMeasurements, useAddMeasurement, calculateBMI, getBMICategory } from "@/hooks/useMeasurements";
import { useProfile } from "@/hooks/useProfile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calculator, TrendingUp, Scale, Ruler, Loader2 } from "lucide-react";

const BMI = () => {
  const { data: profile } = useProfile();
  const { data: measurements } = useMeasurements();
  const addMeasurement = useAddMeasurement();

  const [weight, setWeight] = useState(profile?.weight_kg?.toString() || "");
  const [height, setHeight] = useState(profile?.height_cm?.toString() || "");
  const [calculatedBMI, setCalculatedBMI] = useState<number | null>(null);

  const handleCalculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (w > 0 && h > 0) {
      setCalculatedBMI(calculateBMI(w, h));
    }
  };

  const handleSave = async () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (w > 0) {
      await addMeasurement.mutateAsync({
        weightKg: w,
        heightCm: h > 0 ? h : undefined,
      });
    }
  };

  const latestMeasurement = measurements?.[0];
  const currentBMI = calculatedBMI || latestMeasurement?.bmi;
  const bmiCategory = currentBMI ? getBMICategory(currentBMI) : null;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display mb-4">KALKULATORI BMI</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Llogarit Indeksin e Masës Trupore dhe ndiq ndryshimet
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card variant="gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                Llogarit BMI
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Pesha (kg)</label>
                <div className="relative">
                  <Scale className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="70"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Gjatësia (cm)</label>
                <div className="relative">
                  <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="175"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="pl-12"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="default" onClick={handleCalculate} className="flex-1">
                  Llogarit
                </Button>
                <Button
                  variant="energy"
                  onClick={handleSave}
                  disabled={addMeasurement.isPending}
                  className="flex-1"
                >
                  {addMeasurement.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Ruaj"}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card variant="glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Rezultati
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentBMI ? (
                <div className="text-center py-8">
                  <div className="text-7xl font-display text-gradient mb-4">
                    {currentBMI.toFixed(1)}
                  </div>
                  <div className={`text-2xl font-semibold ${bmiCategory?.color}`}>
                    {bmiCategory?.label}
                  </div>
                  <div className="mt-6 text-sm text-muted-foreground">
                    <div className="flex justify-between mb-2">
                      <span>Nënpeshë</span>
                      <span>&lt; 18.5</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Normal</span>
                      <span>18.5 - 24.9</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Mbipeshë</span>
                      <span>25 - 29.9</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Obez</span>
                      <span>&gt; 30</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  Shkruani peshën dhe gjatësinë për të llogaritur BMI
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {measurements && measurements.length > 0 && (
          <Card variant="gradient" className="mt-8">
            <CardHeader>
              <CardTitle>Historia e Matjeve</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {measurements.slice(0, 10).map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                  >
                    <div>
                      <span className="font-semibold">{m.weight_kg} kg</span>
                      {m.height_cm && (
                        <span className="text-muted-foreground ml-2">• {m.height_cm} cm</span>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      {m.bmi && (
                        <span className={getBMICategory(m.bmi).color}>
                          BMI: {m.bmi}
                        </span>
                      )}
                      <span className="text-sm text-muted-foreground">
                        {new Date(m.measured_at).toLocaleDateString("sq-AL")}
                      </span>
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

export default BMI;
