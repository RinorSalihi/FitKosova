import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  UserPlus,
  Target,
  Dumbbell,
  TrendingUp,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: UserPlus,
      title: "Krijoni Llogarinë",
      description:
        "Regjistrohuni falas dhe krijoni profilin tuaj personal me të dhënat tuaja bazike.",
      details: [
        "Regjistrimi zgjat vetëm 1 minutë",
        "Email dhe fjalëkalim i sigurt",
        "Pa karta krediti apo pagesa",
      ],
    },
    {
      number: "02",
      icon: Target,
      title: "Zgjidhni Qëllimin",
      description:
        "Përcaktoni qëllimin tuaj të fitnesit: humbje peshe, rritje muskujsh, ose fitnes i përgjithshëm.",
      details: [
        "Tre programe të ndryshme",
        "Të përshtatura për nivele të ndryshme",
        "Fleksibilitet i plotë",
      ],
    },
    {
      number: "03",
      icon: Dumbbell,
      title: "Filloni Stërvitjen",
      description:
        "Ndiqni programet e detajuara me ushtrime të qarta dhe udhëzime profesionale.",
      details: [
        "Ushtrime të ilustruara",
        "Kohëzgjatje dhe përsëritje të specifikuara",
        "Shënoni progresin në kohë reale",
      ],
    },
    {
      number: "04",
      icon: TrendingUp,
      title: "Ndiqni Progresin",
      description:
        "Monitoroni përparimin tuaj me statistika të detajuara dhe grafiqe vizuale.",
      details: [
        "Historiku i BMI",
        "Statistika të stërvitjeve",
        "Grafiqe të progresit",
      ],
    },
  ];

  const benefits = [
    "Programe profesionale stërvitjeje",
    "Kalkulatori i BMI me histori",
    "Ndiqni çdo stërvitje të përfunduar",
    "Statistika të detajuara të progresit",
    "Dizajn i thjeshtë dhe intuitiv",
    "Krejtësisht në gjuhën shqipe",
    "Falas për të gjithë përdoruesit",
    "Funksionon në çdo pajisje",
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-display mb-6">
            SI <span className="text-gradient">FUNKSIONON</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Katër hapa të thjeshtë për të filluar udhëtimin tuaj drejt një jete më të
            shëndetshme dhe aktive.
          </p>
        </div>

        {/* Steps Section */}
        <div className="grid gap-8 mb-16">
          {steps.map((step, index) => (
            <Card
              key={step.number}
              variant="gradient"
              className="overflow-hidden"
            >
              <CardContent className="p-0">
                <div className="grid md:grid-cols-12 gap-0">
                  <div className="md:col-span-2 bg-primary/10 p-6 flex items-center justify-center">
                    <span className="text-5xl md:text-6xl font-display text-gradient">
                      {step.number}
                    </span>
                  </div>
                  <div className="md:col-span-10 p-6 md:p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-display mb-3">
                          {step.title}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          {step.description}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {step.details.map((detail) => (
                            <div
                              key={detail}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <CheckCircle className="w-4 h-4 text-primary" />
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <Card variant="glow" className="mb-16">
          <CardContent className="p-8 md:p-12">
            <h2 className="text-3xl font-display text-center mb-10">
              PËRFITIMET E FITKOSOVA
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-display mb-6">GATI PËR TË FILLUAR?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Bashkohuni me mijëra përdorues të tjerë që tashmë kanë filluar
            udhëtimin e tyre drejt fitnesit.
          </p>
          <Link to="/auth">
            <Button variant="hero" size="xl">
              Fillo Tani Falas
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;