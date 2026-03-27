import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  email: z.string().trim().email('Invalid email').max(255),
  subject: z.string().trim().min(1, 'Subject is required').max(200),
  message: z.string().trim().min(1, 'Message is required').max(2000),
});

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'resaliniilva26@gmail.com',
    href: 'mailto:resaliniilva26@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+62 821 6246 6292',
    href: 'tel:+6282162466292',
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });

      if (error) throw error;

      toast({
        title: 'Message sent! ✨',
        description: 'I will reply as soon as possible.',
      });

      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast({
        title: 'Failed!',
        description: 'Something went wrong. Try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-2 block">Contact</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Contact Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">

          {/* INFO */}
          <div className="space-y-4">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.a
                  key={i}
                  href={info.href}
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:shadow-card-hover"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    <p className="font-medium">{info.value}</p>
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6 p-6 glass rounded-2xl shadow-card relative"
          >

            {/* LOADING OVERLAY */}
            {isSubmitting && (
              <div className="absolute inset-0 bg-background/60 backdrop-blur flex items-center justify-center rounded-2xl z-10">
                <Loader2 className="animate-spin" />
              </div>
            )}

            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className={errors.name && 'border-destructive'}
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}

            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className={errors.email && 'border-destructive'}
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}

            <Input
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              className={errors.subject && 'border-destructive'}
            />
            {errors.subject && <p className="text-xs text-destructive">{errors.subject}</p>}

            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message..."
              rows={5}
              className={errors.message && 'border-destructive'}
            />
            {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}

            <Button type="submit" className="w-full rounded-full">
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </Button>

          </motion.form>
        </div>
      </div>
    </section>
  );
}