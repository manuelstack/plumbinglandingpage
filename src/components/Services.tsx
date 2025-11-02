import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Wrench, AlertCircle, ThermometerSun, Pipette, Home } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Emergency Repairs",
    description: "24/7 emergency plumbing repairs for urgent issues. We're always here when you need us most."
  },
  {
    icon: Droplets,
    title: "Leak Detection",
    description: "Advanced leak detection and repair services to prevent water damage and save on bills."
  },
  {
    icon: AlertCircle,
    title: "Drain Cleaning",
    description: "Professional drain cleaning and unclogging services for all types of blockages."
  },
  {
    icon: ThermometerSun,
    title: "Water Heater Service",
    description: "Installation, repair, and maintenance of all water heater types and brands."
  },
  {
    icon: Pipette,
    title: "Pipe Installation",
    description: "Complete pipe installation and replacement services with quality materials."
  },
  {
    icon: Home,
    title: "Bathroom Remodeling",
    description: "Full bathroom renovation services including fixtures, plumbing, and design."
  }
];

interface ServicesProps {
  id?: string;
}

const Services: React.FC<ServicesProps> = ({ id }) => {
  return (
    <section id={id} className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive plumbing solutions for residential and commercial properties
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20"
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
