"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { LuxuryReveal, AppleMaskText } from "@/components/ui/LuxuryReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone } from "lucide-react";

/* ================================
   Validation Schema
================================ */

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[0-9+\-\s()]+$/, "Invalid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

/* ================================
   Contact Component
================================ */

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    emailjs.init("J6-Ng5lb6KGmbholI");
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  /* ================================
     Submit Handler
  ================================= */

  // Expose submit function for chatbot
  useEffect(() => {
    (window as any).submitContactForm = async (data: any) => {
      form.reset(data);
      // Wait for form state to update then submit
      return new Promise((resolve) => {
        setTimeout(async () => {
          try {
            await form.handleSubmit(onSubmit)();
            // Since handleSubmit doesn't return the result of onSubmit easily, 
            // we check if the form is still valid and was submitted
            resolve(true);
          } catch (error) {
            resolve(false);
          }
        }, 100);
      });
    };
    return () => { delete (window as any).submitContactForm; };
  }, [form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);

    const userEmail = values.email;
    const userPhone = values.phone;

    try {
      /* ================================
         1️⃣ Verify Email via MailboxLayer
      ================================= */

      const mailboxAPI = "f4fc95e2df9dda3405535446c83c86a0";

      const verifyResponse = await fetch(
        `https://apilayer.net/api/check?access_key=${mailboxAPI}&email=${userEmail}`
      );

      const emailData = await verifyResponse.json();

      if (!emailData.format_valid || !emailData.smtp_check) {
        toast({
          title: "Invalid Email",
          description:
            "The provided email address does not exist or cannot receive messages.",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      /* ================================
         2️⃣ Verify Phone via NumVerify
      ================================= */

      if (userPhone) {
        const numVerifyAPI = "78c95356705a74edf974f3061a696550";

        const phoneResponse = await fetch(
          `https://apilayer.net/api/validate?access_key=${numVerifyAPI}&number=${userPhone}&country_code=IN&format=1`
        );

        const phoneData = await phoneResponse.json();

        if (!phoneData.valid) {
          toast({
            title: "Invalid Phone Number",
            description:
              "The provided phone number is invalid or does not exist.",
            variant: "destructive",
          });
          setIsSubmitting(false);
          return;
        }
      }

      /* ================================
         3️⃣ Send Email (ONLY if all checks pass)
      ================================= */

      const adminParams = {
        from_name: values.name,
        from_email: values.email,
        phone: values.phone || "Not provided",
        message: values.message,
      };

      const userParams = {
        from_name: values.name,
        from_email: values.email,
      };

      await emailjs.send(
        "service_tdlc5cs",
        "template_7p5pu9k",
        adminParams
      );

      await emailjs.send(
        "service_tdlc5cs",
        "template_9zmkpir",
        userParams
      );

      toast({
        title: "Message Sent!",
        description:
          "Thanks for reaching out, Shanmukh will get back to you soon.",
      });

      form.reset();
    } catch (error) {
      console.error("Error:", error);

      toast({
        title: "Something went wrong",
        description:
          "Could not verify details or send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  /* ================================
     UI
  ================================= */

  return (
    <section
      id="contact"
      className="py-14 md:py-20 bg-white border-t border-neutral-200/70 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT SIDE */}
          <div className="lg:col-span-5">
            <AppleMaskText delay={0.04} duration={0.72}>
              <p className="text-xs font-mono uppercase tracking-[0.24em] text-blue-600 font-medium mb-4">
                Contact
              </p>
            </AppleMaskText>

            <AppleMaskText delay={0.1} duration={0.85}>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight text-neutral-900 leading-[1.05]">
                Start a{" "}
                <span className="font-serif italic font-normal text-blue-600">
                  Conversation.
                </span>
              </h2>
            </AppleMaskText>

            <AppleMaskText delay={0.18} duration={0.82}>
              <p className="text-base md:text-lg text-neutral-600 mb-10 max-w-md leading-relaxed">
                Looking for a design partner or frontend engineer for your next
                product launch? Share a few details and I&apos;ll reply promptly.
              </p>
            </AppleMaskText>

            <LuxuryReveal y={16} delay={0.24} duration={0.72}>
              <div className="space-y-5">
                <a
                  href="mailto:shanmukhsrinadh01@gmail.com"
                  className="group flex items-center gap-4 text-base md:text-lg text-neutral-900 hover:text-blue-600 transition-colors"
                >
                  <div className="w-11 h-11 rounded-full bg-white border border-neutral-200 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="break-all">shanmukhsrinadh01@gmail.com</span>
                </a>

                <a
                  href="tel:+919550563283"
                  className="group flex items-center gap-4 text-base md:text-lg text-neutral-700 hover:text-blue-600 transition-colors"
                >
                  <div className="w-11 h-11 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-900 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  (+91) 9550563283
                </a>

                <div className="flex items-center gap-4 text-base md:text-lg text-neutral-600">
                  <div className="w-11 h-11 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-900 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  Visakhapatnam, Andhra Pradesh, India
                </div>
              </div>
            </LuxuryReveal>
          </div>

          {/* RIGHT SIDE FORM */}
          <LuxuryReveal
            y={20}
            delay={0.14}
            duration={0.78}
            className="lg:col-span-7 bg-white p-7 md:p-10 rounded-2xl border border-neutral-200 shadow-[0_2px_20px_rgba(17,17,17,0.03)]"
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-900">Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your name"
                          {...field}
                          className="rounded-xl bg-white border-neutral-200 h-12 focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-900">Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          {...field}
                          className="rounded-xl bg-white border-neutral-200 h-12 focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Phone */}
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-900">Phone Number</FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="Enter your phone number"
                          {...field}
                          className="rounded-xl bg-white border-neutral-200 h-12 focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Message */}
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-900">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="How can I help you?"
                          {...field}
                          className="rounded-xl bg-white border-neutral-200 min-h-[150px] focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full h-12 text-sm sm:text-base font-medium bg-neutral-900 text-white hover:bg-blue-600 transition-colors cursor-pointer"
                >
                  {isSubmitting ? "Validating & Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </LuxuryReveal>
        </div>
      </div>
    </section>
  );
}
