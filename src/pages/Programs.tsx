import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Flame,
  Dumbbell,
  Heart,
  Clock,
  Calendar,
  Star,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const Programs = () => {
  const programs = [
    {
      id: "weight_loss",
      icon: Flame,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
      title: "Program për Humbje Peshe",
      subtitle: "Djegie Kalorike & Kardiofitnes",
      description:
        "Program i plotë me kombinim të stërvitjeve kardio dhe HIIT për djegie efektive të kalorive dhe humbje të shëndetshme të peshës.",
      duration: "4-8 javë",
      level: "Fillestar deri Mesatar",
      features: [
        "Stërvitje kardio me intensitet të lartë",
        "Intervale HIIT për djegie maksimale",
        "Ushtrime me peshën e trupit",
        "Kombinimet funksionale",
      ],
      benefits: [
        "Humbja e 0.5-1 kg në javë",
        "Rritje e metabolizmit",
        "Përmirësim i qëndrueshmërisë",
        "Forcim i sistemit kardiovaskular",
      ],
    },
    {
      id: "muscle_gain",
      icon: Dumbbell,
      color: "text-primary",
      bgColor: "bg-primary/10",
      title: "Program për Rritje Muskulore",
      subtitle: "Forcë & Hipertrofi",
      description:
        "Program i strukturuar me pesha progresive për ndërtimin e masës muskulore, rritjen e forcës dhe zhvillimin fizik.",
      duration: "6-12 javë",
      level: "Mesatar deri Avancuar",
      features: [
        "Stërvitje me pesha të lira dhe makineri",
        "Programe të ndara sipas grupeve muskulore",
        "Overload progresiv për rritje",
        "Fokus në lëvizje të përbëra",
      ],
      benefits: [
        "Rritje e masës muskulore",
        "Forcim i kockave dhe nyjeve",
        "Përmirësim i qëndrimit trupor",
        "Rritje e metabolizmit bazal",
      ],
    },
    {
      id: "general_fitness",
      icon: Heart,
      color: "text-pink-500",
      bgColor: "bg-pink-500/10",
      title: "Stërvitje e Plotë e Trupit",
      subtitle: "Mirëqenie & Balancë",
      description:
        "Program i balancuar që kombinon elemetet e kardios, forcës dhe fleksibilitetit për fitnes të përgjithshëm dhe mirëqenie.",
      duration: "4-6 javë",
      level: "Të gjitha nivelet",
      features: [
        "Kombinim i kardios dhe forcës",
        "Ushtrime për fleksibilitet",
        "Stërvitje funksionale ditore",
        "I përshtatshëm për çdo nivel",
      ],
      benefits: [
        "Përmirësim i shëndetit të përgjithshëm",
        "Rritje e energjisë ditore",
        "Zvogëlim i stresit",
        "Përmirësim i cilësisë së gjumit",
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-display mb-6">
            PROGRAMET <span className="text-gradient">TONA</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tre programe profesionale të dizajnuara për qëllime të ndryshme fitnesit.
            Zgjidhni atë që përshtatet më mirë me qëllimet tuaja.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid gap-8 mb-16">
          {programs.map((program) => (
            <Card key={program.id} variant="gradient" className="overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-12 gap-0">
                  {/* Left Section - Program Info */}
                  <div className="lg:col-span-5 p-8">
                    <div className={`w-16 h-16 rounded-2xl ${program.bgColor} flex items-center justify-center mb-6`}>
                      <program.icon className={`w-8 h-8 ${program.color}`} />
                    </div>
                    <p className={`text-sm font-medium ${program.color} mb-2`}>
                      {program.subtitle}
                    </p>
                    <h2 className="text-3xl font-display mb-4">{program.title}</h2>
                    <p className="text-muted-foreground mb-6">{program.description}</p>
                    
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Star className="w-4 h-4 text-primary" />
                        <span>{program.level}</span>
                      </div>
                    </div>

                    <Link to="/auth">
                      <Button variant="default" className="gap-2">
                        Fillo Programin
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>

                  {/* Right Section - Features & Benefits */}
                  <div className="lg:col-span-7 bg-secondary/30 p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-lg font-display mb-4">Çfarë Përfshin</h3>
                        <div className="space-y-3">
                          {program.features.map((feature) => (
                            <div key={feature} className="flex items-center gap-3">
                              <Dumbbell className="w-4 h-4 text-primary flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-display mb-4">Përfitimet</h3>
                        <div className="space-y-3">
                          {program.benefits.map((benefit) => (
                            <div key={benefit} className="flex items-center gap-3">
                              <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{benefit}</span>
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

        {/* CTA Section */}
        <Card variant="glow">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-3xl font-display mb-4">NUK JENI TË SIGURT?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Nëse nuk jeni të sigurt se cili program është i duhur për ju, filloni me
              programin e Fitnesit të Përgjithshëm. Ai ofron një bazë të fortë dhe mund
              të kaloni në programe më specifike më vonë.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <Button variant="hero" size="xl">
                  Fillo Falas
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/how-it-works">
                <Button variant="outline" size="xl">
                  Si Funksionon
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Programs;