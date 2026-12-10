import { useState, FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import contactPhoto from "@/assets/contact-student.jpg";

const EMAILJS_SERVICE_ID = "service_jyh7z5p";
const EMAILJS_TEMPLATE_ID = "template_6n1i1ht";
const EMAILJS_PUBLIC_KEY = "dba6ACesxlKtHRPVE";

const formatCurrentTime = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${hour12}:${minutes} ${ampm} ${days[now.getDay()]} ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
};

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const sentAt = formatCurrentTime();
    let saved = false;

    try {
      const { error: saveError } = await supabase.from("contact_submissions").insert({
        name: form.name,
        email: form.email,
        message: form.message,
      });

      if (saveError) {
        console.error("Message could not be saved:", saveError.message);
      } else {
        saved = true;
      }

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          from_name: form.name,
          user_name: form.name,
          email: form.email,
          from_email: form.email,
          user_email: form.email,
          reply_to: form.email,
          phone: form.phone,
          user_phone: form.phone,
          subject: form.subject,
          message: form.message,
          currentTime: sentAt,
          time: sentAt,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      toast({ title: "Message sent!", description: "Thank you for reaching out. We'll get back to you soon.", duration: 5000 });
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      console.error("Message delivery failed:", error);
      if (saved) {
        toast({ title: "Message received", description: "Thank you. Your message was saved successfully.", duration: 5000 });
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        toast({ title: "Message not sent", description: "Please email info@benevolenceislove.org directly.", variant: "destructive", duration: 5000 });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="relative h-[35vh] min-h-[280px] flex items-center justify-center bg-accent">
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-accent-foreground">Contact Us</h1>
          <p className="text-accent-foreground/80 mt-4 max-w-2xl mx-auto text-lg">
            We'd love to hear from you. Get in touch today.
          </p>
        </div>
      </section>

      <section className="relative h-[70vh] min-h-[520px] md:min-h-[800px] md:max-h-[820px] overflow-hidden">
        <img src={contactPhoto} alt="A smiling student in school uniform" className="absolute inset-0 w-full h-full object-cover object-top" />
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-8">
              <h2 className="font-heading text-2xl font-bold text-foreground">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-foreground">Location</h4>
                    <p className="text-muted-foreground text-sm">Kigali, Rwanda</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-primary mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-foreground">Email</h4>
                    <a href="mailto:info@benevolenceislove.org" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                      info@benevolenceislove.org
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-primary mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-foreground">Phone</h4>
                    <a href="tel:+250793145229" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                      +250 793 145 229
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">Name</label>
                <input id="name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">Email</label>
                <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="your@email.com" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1">Phone</label>
                <input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="+250 7xx xxx xxx" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1">Subject</label>
                <input id="subject" type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="What's this about?" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">Message</label>
                <textarea id="message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none" placeholder="How can we help?" />
              </div>
              <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
                <Send size={18} /> {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
