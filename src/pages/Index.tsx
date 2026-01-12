import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dumbbell, Target, TrendingUp, Calculator, ArrowRight, Flame, Heart, Users, CheckCircle } from "lucide-react";

const Index = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: Dumbbell,
      title: "Plane Stërvitjeje",
      description: "Programe profesionale për çdo qëllim fitnesit",
      link: "/workouts",
    },
    {
      icon: Calculator,
      title: "Kalkulatori BMI",
      description: "Llogaritni dhe ndiqni indeksin e masës trupore",
      link: "/bmi",
    },
    {
      icon: TrendingUp,
      title: "Ndiqni Progresin",
      description: "Shikoni statistikat dhe historinë tuaj",
      link: "/progress",
    },
  ];

  const programs = [
    { icon: Flame, title: "Humbje Peshe", color: "text-orange-500" },
    { icon: Dumbbell, title: "Rritje Muskujsh", color: "text-primary" },
    { icon: Heart, title: "Fitnes i Përgjithshëm", color: "text-pink-500" },
  ];

  const benefits = [
    "Programe profesionale",
    "Krejtësisht falas",
    "Për të gjitha nivelet",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex items-center justify-center px-4 pt-20 pb-8 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4 md:mb-8 animate-fade-in">
            <Target className="w-3 h-3 md:w-4 md:h-4 text-primary" />
            <span className="text-xs md:text-sm text-primary">Platforma #1 e Fitnesit në Kosovë</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display tracking-tight mb-4 md:mb-6 animate-slide-up">
            TRANSFORMO
            <span className="block text-gradient">TRUPIN TËND</span>
          </h1>

          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-10 animate-slide-up px-2" style={{ animationDelay: "0.1s" }}>
            Stërvitje profesionale, plane të personalizuara dhe ndjekje e progresit - gjithçka në një vend.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
            {user ? (
              <Link to="/workouts">
                <Button variant="hero" size="lg" className="w-full sm:w-auto">
                  Fillo Stërvitjen
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto">
                    Fillo Tani Falas
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/programs">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Shiko Programet
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Quick Benefits */}
          <div className="flex flex-wrap justify-center gap-3 mt-6 md:mt-10 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - For logged in users */}
      {user && (
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <h2 className="text-4xl md:text-5xl font-display text-center mb-12">
              VAZHDO STËRVITJEN
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Link key={feature.title} to={feature.link}>
                  <Card
                    variant="gradient"
                    className="h-full hover:border-primary/50 hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-8">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                        <feature.icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-display tracking-wide mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Programs Preview - For non-logged users */}
      {!user && (
        <section className="py-20 px-4 bg-card/30">
          <div className="container mx-auto">
            <h2 className="text-4xl md:text-5xl font-display text-center mb-4">
              PROGRAMET TONA
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Tre programe të ndryshme për qëllime të ndryshme fitnesit
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {programs.map((program) => (
                <Card key={program.title} variant="gradient" className="text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center mx-auto mb-4">
                      <program.icon className={`w-8 h-8 ${program.color}`} />
                    </div>
                    <h3 className="text-xl font-display">{program.title}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Link to="/programs">
                <Button variant="outline" size="lg">
                  Shiko të Gjitha Programet
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="py-16 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Ushtrime" },
              { value: "50+", label: "Plane" },
              { value: "10K+", label: "Përdorues" },
              { value: "100%", label: "Falas" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl md:text-5xl font-display text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <Card variant="glow" className="max-w-4xl mx-auto">
              <CardContent className="p-8 md:p-12 text-center">
                <Users className="w-16 h-16 text-primary mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-display mb-4">
                  BASHKOHU ME NE SOT
                </h2>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                  Mijëra përdorues tashmë kanë filluar udhëtimin e tyre drejt një jete
                  më të shëndetshme. Bashkohuni falas dhe filloni transformimin tuaj.
                </p>
                <Link to="/auth">
                  <Button variant="hero" size="xl">
                    Krijo Llogari Falas
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      )}
    </div>
  );
};

export default Index;