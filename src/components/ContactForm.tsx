import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "We'll get back to you soon.",
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="bg-primary/5 backdrop-blur-md rounded-lg shadow-2xl shadow-primary/20 border border-primary/30 p-8 w-full max-w-md">
      <h2 className="text-2xl font-bold text-foreground mb-2">Contact Us</h2>
      <p className="text-muted-foreground mb-6">
        For Customer Support, Send us a note.
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="bg-primary/5 backdrop-blur-sm border-primary/30 text-foreground placeholder:text-muted-foreground"
        />
        
        <Input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg-primary/5 backdrop-blur-sm border-primary/30 text-foreground placeholder:text-muted-foreground"
        />
        
        <Textarea
          placeholder="Enter Your Query"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="bg-primary/5 backdrop-blur-sm border-primary/30 text-foreground placeholder:text-muted-foreground min-h-[120px]"
        />
        
        <Button type="submit" className="w-full shadow-lg shadow-primary/30" size="lg">
          Send Message
        </Button>
      </form>
    </div>
  );
};
