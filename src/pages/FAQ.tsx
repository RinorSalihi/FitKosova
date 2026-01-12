import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { HelpCircle, ArrowRight, MessageCircle } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      category: "Të Përgjithshme",
      questions: [
        {
          q: "Çfarë është FitKosova?",
          a: "FitKosova është një platformë e plotë fitnesit e dizajnuar për përdoruesit në Kosovë. Ofrojmë programe stërvitjeje të personalizuara, kalkulatorë BMI, dhe mjete për gjurmimin e progresit - të gjitha në gjuhën shqipe dhe krejtësisht falas.",
        },
        {
          q: "A është FitKosova falas?",
          a: "Po, FitKosova është krejtësisht falas për të gjithë përdoruesit. Mund të krijoni llogari, të ndiqni programe stërvitjeje, të llogaritni BMI-në, dhe të gjurmoni progresin tuaj pa asnjë kosto.",
        },
        {
          q: "A duhet të kem përvojë në fitness?",
          a: "Jo, programet tona janë të dizajnuara për të gjitha nivelet - nga fillestarët e plotë deri te atletët e avancuar. Çdo program ka udhëzime të qarta dhe mund të përshtatet sipas nivelit tuaj.",
        },
        {
          q: "A funksionon në telefon?",
          a: "Po, FitKosova është e dizajnuar si \"mobile-first\" që do të thotë se funksionon shkëlqyeshëm në telefon, tablet, dhe kompjuter. Mund të stërviteni kudo që jeni.",
        },
      ],
    },
    {
      category: "Llogaria & Profili",
      questions: [
        {
          q: "Si mund të krijoj një llogari?",
          a: "Klikoni butonin \"Fillo Tani\" ose \"Regjistrohu\", plotësoni email-in dhe fjalëkalimin, dhe llogaria juaj do të krijohet menjëherë. Pastaj mund të plotësoni profilin tuaj me të dhëna shtesë.",
        },
        {
          q: "A mund të ndryshoj të dhënat e profilit?",
          a: "Po, mund të ndryshoni të gjitha të dhënat tuaja në çdo kohë duke shkuar te faqja e Profilit. Këtu mund të përditësoni peshën, gjatësinë, qëllimet, dhe informacione të tjera.",
        },
        {
          q: "Çfarë ndodh nëse harroj fjalëkalimin?",
          a: "Kontaktoni ekipin tonë përmes faqjes së Kontaktit dhe do t'ju ndihmojmë të rivendosni qasjen në llogarinë tuaj.",
        },
      ],
    },
    {
      category: "Programet & Stërvitjet",
      questions: [
        {
          q: "Si zgjedh programin e duhur?",
          a: "Kemi tre programe kryesore: Humbje Peshe (për djegien e kalorive), Rritje Muskujsh (për ndërtimin e forcës), dhe Fitnes i Përgjithshëm (për mirëqenie të plotë). Zgjidhni bazuar në qëllimin tuaj kryesor.",
        },
        {
          q: "Sa zgjat çdo stërvitje?",
          a: "Stërvitjet zakonisht zgjasin 30-60 minuta, varësisht nga programi dhe dita. Çdo ushtrim ka kohëzgjatje të specifikuar që mund ta shihni para se të filloni.",
        },
        {
          q: "A mund të ndryshoj programin gjatë rrugës?",
          a: "Po, mund të kaloni nga një program në tjetrin në çdo kohë. Progresi juaj i mëparshëm do të ruhet dhe mund të ktheheni te ai kurdo.",
        },
        {
          q: "Çfarë pajisjesh nevojiten?",
          a: "Shumica e ushtrimeve mund të bëhen me peshën e trupit. Disa programe mund të kërkojnë pesha ose pajisje bazike, por do të specifikohet qartë për çdo ushtrim.",
        },
      ],
    },
    {
      category: "BMI & Progresi",
      questions: [
        {
          q: "Çfarë është BMI?",
          a: "BMI (Body Mass Index) është indeksi i masës trupore - një matje që përdor peshën dhe gjatësinë tuaj për të vlerësuar nëse jeni në peshë të shëndetshme. Kategoritë janë: nënpeshë, normal, mbipeshë, dhe obez.",
        },
        {
          q: "Sa shpesh duhet të llogarit BMI-në?",
          a: "Rekomandojmë të llogaritni dhe ruani BMI-në një herë në javë, në të njëjtën kohë të ditës. Kjo ju jep një pamje të qartë të progresit pa u shqetësuar nga luhatjet e përditshme.",
        },
        {
          q: "A ruhen të dhënat e mia automatikisht?",
          a: "Po, të gjitha stërvitjet e përfunduara dhe matjet e BMI ruhen automatikisht në llogarinë tuaj. Mund t'i shihni në faqjen e Progresit në çdo kohë.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">Keni pyetje? Kemi përgjigje!</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display mb-6">
            PYETJE TË <span className="text-gradient">SHPESHTA</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Gjeni përgjigjet për pyetjet më të zakonshme rreth FitKosova dhe
            shërbimeve tona.
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-8 mb-16">
          {faqs.map((section) => (
            <Card key={section.category} variant="gradient">
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-display mb-6 text-primary">
                  {section.category}
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {section.questions.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left hover:text-primary">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact CTA */}
        <Card variant="glow">
          <CardContent className="p-8 text-center">
            <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-display mb-4">NUK GJETËT PËRGJIGJEN?</h2>
            <p className="text-muted-foreground mb-6">
              Nëse keni pyetje të tjera, na kontaktoni dhe do t'ju përgjigjemi sa më
              shpejt të jetë e mundur.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Na Kontaktoni
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FAQ;