import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import heroImage from "@/assets/hero-plumbing.jpg";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const Hero = () => {
  const { toast } = useToast();
  const [isRequesting, setIsRequesting] = useState(false);

  const handleQuoteRequest = async () => {
    setIsRequesting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
      toast({
        title: "Quote Request Initiated!",
        description: "We'll contact you shortly to discuss your plumbing needs.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsRequesting(false);
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-primary/80" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Expert Plumbing Services
          <span className="block text-accent mt-2">Available 24/7</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-100">
          Fast, reliable, and professional plumbing solutions for your home and business
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
          <Button 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-white text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
          >
            <Phone className="mr-2 h-5 w-5" />
            Call Now: (555) 123-4567
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 backdrop-blur-sm"
            onClick={handleQuoteRequest}
            disabled={isRequesting}
          >
            {isRequesting ? "Requesting..." : "Request Quote"}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
