import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Licensed and insured professionals",
  "24/7 emergency service available",
  "Upfront pricing with no hidden fees",
  "Same-day service in most cases",
  "100% satisfaction guarantee",
  "Over 20 years of experience"
];

interface WhyChooseUsProps {
  id?: string;
}

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ id }) => {
  return (
    <section id={id} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Why Choose Us?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're committed to providing the highest quality plumbing services with exceptional customer care. Our experienced team treats every job with professionalism and attention to detail.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-primary/5 rounded-2xl p-8 border-2 border-primary/10">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">20+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">5K+</div>
                <div className="text-muted-foreground">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">24/7</div>
                <div className="text-muted-foreground">Available</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">100%</div>
                <div className="text-muted-foreground">Guaranteed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
