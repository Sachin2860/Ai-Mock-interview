import { Container } from "@/components/container";
import { Headings } from "@/components/headings";
import { Button } from "@/components/ui/button";
import { Newspaper, Sparkles, Target, Video } from "lucide-react";
import { Link } from "react-router-dom";

export const ServicesPage = () => {
  return (
    <Container className="py-12 md:py-16">
      <div className="text-center max-w-3xl mx-auto">
        <Headings
          title="How We Help You Succeed"
          description="Our platform is designed to provide you with a comprehensive, end-to-end interview preparation experience. Explore our core services below."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
        <FeatureCard
          icon={<Target className="text-primary" />}
          title="Personalized Question Bank"
          description="Don't just practice random questions. Our AI generates a custom set of 5 interview questions based on the specific Job Position, Description, and Tech Stack you provide."
        />
        <FeatureCard
          icon={<Video className="text-primary" />}
          title="Realistic Interview Simulation"
          description="Practice your answers in a low-stress environment. Use your webcam and microphone to record your answers to each question, just like a real remote interview. We never record your video, ensuring your privacy."
        />
        <FeatureCard
          icon={<Sparkles className="text-primary" />}
          title="Instant AI-Powered Feedback"
          description="After you answer, our AI gets to work. It compares your response to the ideal answer and provides immediate, constructive feedback to help you improve."
        />
        <FeatureCard
          icon={<Newspaper className="text-primary" />}
          title="Detailed Performance Reports"
          description="Review your performance for each interview. Get a detailed breakdown of your answers, the expected answers, your AI-generated feedback, and a rating out of 10 for each question."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 items-center">
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold">
            From Preparation to Feedback
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Our service covers the entire interview preparation lifecycle.
            It starts with you defining the role you're targeting. From there,
            our AI creates a tailored interview. You take the interview,
            practicing your delivery and articulation. Finally, you receive a
            comprehensive feedback report you can use to study and improve.
          </p>
          <Link to="/generate">
            <Button className="mt-4">
              Start Your First Interview
              <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div>
          <img
            src="/assets/img/office.jpg"
            alt="Modern Office"
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
      </div>
    </Container>
  );
};

// Helper component for the feature cards
const FeatureCard = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <div className="border p-6 rounded-lg shadow-sm bg-card h-full">
    <div className="flex items-center gap-3">
      {icon}
      <h4 className="text-lg font-semibold">{title}</h4>
    </div>
    <p className="text-sm text-muted-foreground mt-3">{description}</p>
  </div>
);