import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Upload, File, X, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

const formSchema = z.object({
  name:        z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone:       z.string().min(10, { message: "Valid phone number required." }),
  address:     z.string().min(5, { message: "Please enter your address." }),
  email:       z.string().email({ message: "Invalid email address." }).optional().or(z.literal("")),
  serviceType: z.string().optional(),
  description: z.string().optional(),
  quantity:    z.string().optional(),
  deadline:    z.string().optional(),
});

export default function QuoteForm() {
  const [fileName, setFileName] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "", phone: "", address: "",
      email: "", serviceType: "", description: "", quantity: "1", deadline: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const lines = [
      `Hi Techorative! 👋`,
      ``,
      `I'd like to get a quote.`,
      ``,
      `*Name:* ${values.name}`,
      `*Phone:* ${values.phone}`,
      `*Address:* ${values.address}`,
      values.email       ? `*Email:* ${values.email}`           : null,
      values.serviceType ? `*Service:* ${values.serviceType}`   : null,
      values.quantity    ? `*Quantity:* ${values.quantity}`     : null,
      values.deadline    ? `*Deadline:* ${values.deadline}`     : null,
      values.description ? `\n*Details:* ${values.description}` : null,
      fileName           ? `*File:* ${fileName} (will share separately)` : null,
      ``,
      `Please share pricing and availability. Thank you!`,
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`, "_blank");
    form.reset();
    setFileName(null);
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  return (
    <div className="container mx-auto px-4 md:px-8 max-w-4xl">
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold mb-4"
        >
          Let's Build <span className="text-primary">Something</span>
        </motion.h2>
        <p className="text-muted-foreground text-lg">Request a custom quote for your project.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-6 md:p-10 border-t-4 border-t-primary"
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

            {/* Row 1: Name* + Email */}
            <div className="grid md:grid-cols-2 gap-6">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Full Name <span className="text-primary">*</span></FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" className="bg-background/50 border-white/10 h-12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="john@example.com" type="email" className="bg-background/50 border-white/10 h-12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            {/* Row 2: Phone* + Address* */}
            <div className="grid md:grid-cols-2 gap-6">
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Phone Number <span className="text-primary">*</span></FormLabel>
                  <FormControl>
                    <Input placeholder="+91 93094 47210" className="bg-background/50 border-white/10 h-12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="address" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Address <span className="text-primary">*</span></FormLabel>
                  <FormControl>
                    <Input placeholder="Your delivery address" className="bg-background/50 border-white/10 h-12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            {/* Row 3: Service + Quantity + Deadline */}
            <div className="grid md:grid-cols-3 gap-6">
              <FormField control={form.control} name="serviceType" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Service Required</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-background/50 border-white/10 h-12">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="3d-printing">3D Printing</SelectItem>
                      <SelectItem value="laser-cutting">Laser Cutting</SelectItem>
                      <SelectItem value="both">Both / Unsure</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="quantity" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Quantity</FormLabel>
                  <FormControl>
                    <Input type="number" min="1" className="bg-background/50 border-white/10 h-12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="deadline" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Deadline (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Next Week" className="bg-background/50 border-white/10 h-12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            {/* Description */}
            <FormField control={form.control} name="description" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white">Project Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe your project, dimensions, material preference..."
                    className="bg-background/50 border-white/10 min-h-[120px] resize-y"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            {/* File Upload */}
            <div>
              <label className="text-white mb-2 block text-sm font-medium">Optional: Attach your design file</label>
              <div className="border-2 border-dashed border-white/10 bg-background/30 rounded-lg p-8 text-center hover:border-primary/50 transition-colors relative">
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                />
                {fileName ? (
                  <div className="flex flex-col items-center justify-center">
                    <File className="w-10 h-10 text-primary mb-2" />
                    <p className="text-white font-medium">{fileName}</p>
                    <button
                      type="button"
                      className="text-sm text-destructive mt-2 flex items-center"
                      onClick={(e) => { e.preventDefault(); setFileName(null); }}
                    >
                      <X className="w-4 h-4 mr-1" /> Remove file
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center">
                    <Upload className="w-10 h-10 text-muted-foreground mb-4" />
                    <p className="text-white font-medium mb-1">Click or drag file to upload</p>
                    <p className="text-sm text-muted-foreground mb-4">Max 25MB file size</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {['STL', 'OBJ', 'SVG', 'DXF', 'PDF', 'PNG', 'JPG'].map(ext => (
                        <span key={ext} className="text-xs bg-white/5 border border-white/10 px-2 py-1 text-muted-foreground">
                          {ext}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center pt-4">
              <Button
                type="submit"
                size="lg"
                className="w-full md:w-auto px-12 h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90 font-semibold rounded-none flex items-center gap-2"
              >
                <MessageCircle size={20} />
                Send on WhatsApp
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                Fields marked <span className="text-primary font-bold">*</span> are required — rest are optional.
              </p>
            </div>

          </form>
        </Form>
      </motion.div>
    </div>
  );
}
