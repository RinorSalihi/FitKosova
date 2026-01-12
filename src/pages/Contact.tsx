import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  MessageSquare,
  Clock,
  CheckCircle,
} from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success("Mesazhi u dërgua me sukses!");
    setFormData({ name: "", email: "", subject: "", message: "" });

    // Reset success state after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "info@fitkosova.com",
      description: "Dërgoni email në çdo kohë",
    },
    {
      icon: Phone,
      label: "Telefon",
      value: "+383 44 123 456",
      description: "E hënë - E premte, 09:00 - 17:00",
    },
    {
      icon: MapPin,
      label: "Adresa",
      value: "Prishtinë, Kosovë",
      description: "Zyrat tona kryesore",
    },
    {
      icon: Clock,
      label: "Orari",
      value: "24/7 Online",
      description: "Platforma është gjithmonë e disponueshme",
    },
  ];

  const feedbackTopics = [
    "Sugjerim për përmirësim",
    "Raportim problemi teknik",
    "Kërkesë për ushtrime të reja",
    "Pyetje për programet",
    "Bashkëpunim",
    "Tjetër",
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-display mb-6">
            NA <span className="text-gradient">KONTAKTONI</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Keni pyetje, sugjerime, ose dëshironi të na jepni feedback? Jemi këtu
            për t'ju ndihmuar.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card variant="gradient">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Dërgoni Mesazh
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-display mb-4">Faleminderit!</h3>
                    <p className="text-muted-foreground">
                      Mesazhi juaj u dërgua me sukses. Do t'ju kontaktojmë sa më
                      shpejt të jetë e mundur.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-muted-foreground mb-2 block">
                          Emri i Plotë
                        </label>
                        <Input
                          type="text"
                          placeholder="Emri juaj"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-2 block">
                          Email
                        </label>
                        <Input
                          type="email"
                          placeholder="email@shembull.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Tema
                      </label>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {feedbackTopics.map((topic) => (
                          <Button
                            key={topic}
                            type="button"
                            variant={formData.subject === topic ? "default" : "outline"}
                            size="sm"
                            onClick={() =>
                              setFormData({ ...formData, subject: topic })
                            }
                          >
                            {topic}
                          </Button>
                        ))}
                      </div>
                      <Input
                        type="text"
                        placeholder="Ose shkruani temën tuaj"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">
                        Mesazhi
                      </label>
                      <Textarea
                        placeholder="Shkruani mesazhin tuaj këtu..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        rows={6}
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="energy"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          Duke dërguar...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="w-5 h-5" />
                          Dërgo Mesazhin
                        </span>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            {contactInfo.map((info) => (
              <Card key={info.label} variant="gradient">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-semibold mb-1">{info.value}</p>
                      <p className="text-xs text-muted-foreground">
                        {info.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card variant="glow">
              <CardContent className="p-6 text-center">
                <h3 className="font-display text-lg mb-2">FEEDBACK I SHPEJTË</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Mendimi juaj na ndihmon të përmirësohemi vazhdimisht.
                </p>
                <div className="flex justify-center gap-2">
                  {["😊", "😐", "😕"].map((emoji) => (
                    <button
                      key={emoji}
                      className="w-12 h-12 text-2xl rounded-lg bg-secondary/50 hover:bg-primary/20 transition-colors"
                      onClick={() => toast.success("Faleminderit për feedback-un!")}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;