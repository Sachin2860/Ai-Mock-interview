import { Container } from "@/components/container";
import { Headings } from "@/components/headings";
import { Button } from "@/components/ui/button";
import { CheckCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export const AboutPage = () => {
  return (
    <Container className="py-12 md:py-16">
      <div className="text-center max-w-3xl mx-auto">
        <Headings
          title="Our Mission: Empowering Your Career Success"
          description="We believe that practice and preparation are the keys to unlocking your potential. Our platform is dedicated to providing the most realistic and helpful interview preparation experience, powered by cutting-edge AI."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 items-center">
        <div>
          <img
            src="/assets/img/hero.jpg"
            alt="AI Interview"
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold">What We Do</h3>
          <p className="text-muted-foreground leading-relaxed">
            Interviews are stressful. We get it. That's why we built an AI-powered
            platform that lets you conduct mock interviews tailored to the exact
            job you're applying for.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our system generates custom questions based on your target job position,
            description, and required tech stack. You can then practice your
            answers, receive instant feedback, and get detailed ratings to
            understand your strengths and weaknesses.
          </p>
        </div>
      </div>

      <div className="mt-20">
        <Headings
          title="Why Choose Us?"
          description="Here's what makes our platform different."
          isSubHeading
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <FeatureCard
            icon={<CheckCircle className="text-primary" />}
            title="Personalized Practice"
            description="Stop practicing generic questions. Get a list of questions specifically for your desired role, from 'React Developer' to 'Product Manager'."
          />
          <FeatureCard
            icon={<CheckCircle className="text-primary" />}
            title="Instant, AI-Powered Feedback"
            description="No more guessing. Our AI analyzes your answer and provides a score, detailed feedback, and a comparison against an ideal answer."
          />
          <FeatureCard
            icon={<CheckCircle className="text-primary" />}
            title="Privacy First"
            description="Practice with peace of mind. As we state during the interview, your video is never recorded or stored. It's all about your voice."
          />
        </div>
      </div>

      <div className="text-center mt-20 bg-gray-50 p-12 rounded-lg">
        <Headings
          title="Ready to Ace Your Next Interview?"
          description="Gain the confidence you need to land your dream job."
        />
        <Link to="/generate" className="mt-6 inline-block">
          <Button size="lg">
            Get Started Now
            <Sparkles className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </Container>
  );
};

// A helper component for the "Why Choose Us" section
const FeatureCard = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <div className="border p-6 rounded-lg shadow-sm bg-card">
    <div className="flex items-center gap-3">
      {icon}
      <h4 className="text-lg font-semibold">{title}</h4>
    </div>
    <p className="text-sm text-muted-foreground mt-3">{description}</p>
  </div>
);