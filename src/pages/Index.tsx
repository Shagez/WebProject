import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { CountdownTimer } from "@/components/CountdownTimer";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  
  // Set target date to 30 days from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 30);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "You're on the list!",
      description: "We'll notify you when we launch.",
    });
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20" />
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>
      
      <Navigation />
      
      <main className="relative z-10 min-h-screen flex items-center justify-center px-6 py-24">
        <div className="max-w-7xl w-full mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left side - Main content */}
            <div className="space-y-8">
              <CountdownTimer targetDate={targetDate} />
              
              <div className="inline-block">
                <div className="bg-primary text-primary-foreground px-6 py-2 rounded-md text-lg font-bold uppercase tracking-wide shadow-lg shadow-primary/50">
                  Coming Soon!
                </div>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                  Our new website is on its way.
                </h1>
                
                <p className="text-lg md:text-xl text-muted-foreground">
                  Get notified when we launch.
                </p>
              </div>
              
              <form onSubmit={handleNotifySubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <Input
                  type="email"
                  placeholder="Enter Your Email Here.."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 h-12 bg-card text-card-foreground border-border/50"
                />
                <Button type="submit" size="lg" className="h-12 px-8 shadow-lg shadow-primary/30">
                  Notify Me
                </Button>
              </form>
            </div>
            
            {/* Right side - Contact form */}
            <div className="flex justify-center lg:justify-end">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
