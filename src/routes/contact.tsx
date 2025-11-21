import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { Container } from "@/components/container";
import { Headings } from "@/components/headings";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";

// Setup validation schema
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export const ContactPage = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  // A placeholder submit handler.
  // You can replace this with your email sending logic.
  const onSubmit = (data: FormData) => {
    console.log("Contact form submitted:", data);
    alert("Message sent! (Check the console for data)");
    form.reset();
  };

  return (
    <Container className="py-12 md:py-16">
      <Headings
        title="Contact Us"
        description="We'd love to hear from you. Fill out the form below or use the contact details provided."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
        {/* Column 1: Contact Info */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold">Get in Touch</h3>
          <p className="text-muted-foreground">
            Have questions about our services, features, or pricing?
            <br />
            Our team is here to help.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-primary" />
              <span className="text-gray-700">+919760064505</span>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-gray-700">bhagelsachin@gmail.com</span>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-primary mt-1" />
              <span className="text-gray-700">
                123 Greek Street, Noida City, 202001, India
              </span>
            </div>
          </div>
        </div>

        {/* Column 2: Contact Form */}
        <div>
          <FormProvider {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="w-full space-y-6 rounded-lg border p-6 shadow-md"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Email</FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="How can we help you today?"
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </FormProvider>
        </div>
      </div>
    </Container>
  );
};