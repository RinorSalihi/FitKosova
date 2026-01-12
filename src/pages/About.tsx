import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Award, Heart, MapPin, Dumbbell } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Misioni Ynë",
      description:
        "Të ndihmojmë qytetarët e Kosovës të arrijnë qëllimet e tyre të fitnesit përmes programeve të personalizuara dhe teknologjisë moderne.",
    },
    {
      icon: Heart,
      title: "Pasioni për Shëndetin",
      description:
        "Besojmë se çdo person meriton akses në udhëzime profesionale të fitnesit, pavarësisht nivelit të tyre të përvojës.",
    },
    {
      icon: Award,
      title: "Cilësia e Lartë",
      description:
        "Të gjitha programet tona janë hartuar nga ekspertë të fitnesit me përvojë shumëvjeçare në industri.",
    },
    {
      icon: Users,
      title: "Komuniteti",
      description:
        "Ndërtojmë një komunitet të fortë fitnesit në Kosovë ku të gjithë mbështesin njëri-tjetrin.",
    },
  ];

  const team = [
    {
      name: "Arben Krasniqi",
      role: "Themelues & Trajner Kryesor",
      description: "15+ vjet përvojë në fitness dhe nutricion",
    },
    {
      name: "Blerta Gashi",
      role: "Specialiste e Nutricionit",
      description: "Ekspertë në dietat sportive dhe suplementet",
    },
    {
      name: "Driton Berisha",
      role: "Trajner i Forcës",
      description: "Certifikuar nga NSCA dhe ACE",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">Krijuar në Kosovë, për Kosovë</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display mb-6">
            RRETH <span className="text-gradient">FITKOSOVA</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            FitKosova është platforma kryesore e fitnesit në Kosovë, e dizajnuar për t'ju ndihmuar
            të transformoni jetën tuaj përmes stërvitjes së rregullt dhe të strukturuar.
          </p>
        </div>

        {/* Story Section */}
        <Card variant="gradient" className="mb-16">
          <CardContent className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-display mb-6">Historia Jonë</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    FitKosova lindi nga nevoja për një platformë profesionale fitnesit që i
                    përgjigjet nevojave specifike të komunitetit tonë. Duke parë mungesën e
                    burimeve cilësore në gjuhën shqipe, vendosëm të krijojmë diçka të veçantë.
                  </p>
                  <p>
                    Sot, ne ofrojmë programe të plota stërvitjeje, gjurmimin e progresit, dhe
                    kalkulatorë të ndryshëm shëndetësorë - të gjitha në gjuhën shqipe dhe të
                    përshtatura për nevojat e përdoruesve tanë.
                  </p>
                  <p>
                    Qëllimi ynë është të bëhemi partneri juaj i besuar në udhëtimin drejt një
                    jete më të shëndetshme dhe më aktive.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                  <Dumbbell className="w-32 h-32 text-primary/50" />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-primary/20 blur-xl" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-display text-center mb-10">VLERAT TONA</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} variant="gradient" className="h-full">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-display mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h2 className="text-3xl font-display text-center mb-10">EKIPI YNË</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member) => (
              <Card key={member.name} variant="gradient" className="h-full">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-display mb-1">{member.name}</h3>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;