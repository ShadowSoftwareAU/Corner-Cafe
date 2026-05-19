import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, ArrowRight, Utensils, Instagram, Coffee } from "lucide-react";

import cafeStorefront from "@assets/Screenshot_20260520_080830_Google_1779228584965.jpg";
import cafeSearch from "@assets/Screenshot_20260520_080809_Google_1779228584994.jpg";

const queryClient = new QueryClient();

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

function Home() {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif font-bold text-xl tracking-tight text-foreground">
            The Corner Cafe.
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">Our Vibe</a>
            <a href="#menu" className="text-muted-foreground hover:text-primary transition-colors">Menu</a>
            <a href="#after-dark" className="text-muted-foreground hover:text-primary transition-colors">After Dark</a>
            <a href="#location" className="text-muted-foreground hover:text-primary transition-colors">Location</a>
          </div>
          <Button className="rounded-full px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-medium">
            Order Delivery
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background/90 z-10" />
          <img 
            src="/images/brunch-scene.png" 
            alt="Bustling cafe scene at brunch" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium tracking-wide"
          >
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span>4.9 Stars on Google</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight mb-6 drop-shadow-lg leading-[1.1]"
          >
            Home of <br className="md:hidden" /><span className="text-primary italic">Phat Foods.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-white/90 max-w-2xl font-sans mb-10 drop-shadow-md"
          >
            A warm, unpretentious neighbourhood spot in Camira. Hearty portions, perfectly poured coffee, and a vibe you won't want to leave.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Button size="lg" className="rounded-full px-8 h-14 text-base bg-primary hover:bg-primary/90 text-primary-foreground border-none shadow-xl hover:shadow-primary/25 hover:-translate-y-1 transition-all">
              See the Menu
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 transition-all">
              <MapPin className="w-4 h-4 mr-2" /> Find Us
            </Button>
          </motion.div>
        </div>
      </section>

      {/* The Vibe */}
      <section id="about" className="py-24 md:py-32 px-6 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="lg:w-1/2"
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Just really, really good.
            </motion.h2>
            <motion.div variants={fadeUp} className="w-16 h-1 bg-primary mb-8 rounded-full" />
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed mb-6 font-sans">
              We believe in sun-warmed timber, worn brick, and the smell of fresh coffee grounds. The Corner Cafe is grounded, generous, and genuinely loved by the Camira community.
            </motion.p>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed mb-10 font-sans">
              The kind of place locals keep to themselves but can't stop recommending. Whether you're here for the morning steam off a flat white, or eggs dripping with hollandaise — you're in the right place.
            </motion.p>
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-4 p-4 bg-card rounded-2xl border border-border shadow-sm inline-flex">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-bold font-serif text-lg text-foreground">4.9/5 Rating</div>
                  <div className="text-sm text-muted-foreground font-medium">36 Local Reviews</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square">
              <img src={cafeStorefront} alt="The Corner Cafe Storefront" className="w-full h-full object-cover" />
              <div className="absolute inset-0 border border-black/10 rounded-[2rem] pointer-events-none" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-secondary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section id="menu" className="py-24 md:py-32 px-6 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block"
            >
              Our Signatures
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-foreground"
            >
              Hearty & Generous
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group bg-background rounded-3xl overflow-hidden shadow-sm border border-border hover:shadow-xl hover:border-primary/30 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src="/images/eggs-toast.png" alt="Eggs Benedict" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-2 text-foreground">Classic Brekkie</h3>
                <p className="text-muted-foreground mb-4">Golden poached eggs dripping with hollandaise sauce on thick artisan sourdough toast.</p>
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                  <span className="font-bold text-xl text-foreground">$22</span>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group bg-background rounded-3xl overflow-hidden shadow-sm border border-border hover:shadow-xl hover:border-primary/30 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src="/images/brekkie-wrap.png" alt="Brekkie Wrap" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-2 text-foreground">The Phat Wrap</h3>
                <p className="text-muted-foreground mb-4">A massive, hearty breakfast wrap packed with eggs, crispy bacon, hash brown, and our signature sauce.</p>
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                  <span className="font-bold text-xl text-foreground">$18</span>
                </div>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group bg-background rounded-3xl overflow-hidden shadow-sm border border-border hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary/10 flex items-center justify-center p-8 text-center relative">
                <Utensils className="w-16 h-16 text-secondary/40 absolute" />
                <div className="relative z-10">
                  <h3 className="font-serif text-3xl font-bold text-secondary mb-2">Big Breakfast</h3>
                  <p className="text-sm font-medium text-secondary/80 uppercase tracking-widest">The Legend</p>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-muted-foreground mb-4">Everything you need to conquer the day. Eggs your way, bacon, sausage, mushrooms, tomato, and beans on sourdough.</p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                  <span className="font-bold text-xl text-foreground">$28</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* After Dark Section */}
      <section id="after-dark" className="relative py-32 px-6 bg-[#1a1512] text-[#f4efe8] overflow-hidden">
        {/* Subtle texture/noise would go here via pseudo element in real prod */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <span className="text-[#C8553D] font-bold tracking-wider uppercase text-sm mb-4 block">Weekend Special</span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Cafe <br/><span className="text-[#A66B46] italic">After Dark.</span>
            </h2>
            <p className="text-lg md:text-xl text-[#f4efe8]/80 mb-10 leading-relaxed font-sans font-light">
              When the sun goes down on the weekend, we turn down the lights and turn up the flavour. Join us for a special dinner service every Friday and Saturday from 4pm onwards.
            </p>
            <Button size="lg" className="rounded-full px-8 h-14 bg-[#C8553D] hover:bg-[#C8553D]/90 text-white border-none shadow-lg">
              Book a Table
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative border border-white/10">
              {/* Using a placeholder aesthetic for dinner service, assuming a warm lit interior */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1512] to-transparent z-10" />
              <img src="/images/brunch-scene.png" alt="Dinner atmosphere" className="w-full h-full object-cover filter brightness-50 contrast-125 saturate-150 sepia-[.3]" />
              
              <div className="absolute bottom-8 left-8 right-8 z-20">
                <div className="backdrop-blur-md bg-white/5 border border-white/10 p-6 rounded-2xl">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="text-[#C8553D] w-5 h-5" />
                    <span className="font-bold text-lg font-serif">Fri & Sat, 4pm - Late</span>
                  </div>
                  <p className="text-sm text-white/70">Exclusive dinner menu & crafted drinks.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Coffee */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <div className="aspect-square rounded-full overflow-hidden shadow-2xl relative p-4 bg-card border border-border">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <img src="/images/coffee-art.png" alt="Perfect flat white with latte art" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="md:w-1/2"
          >
            <motion.div variants={fadeUp} className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-8">
              <Coffee className="w-8 h-8 text-secondary" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Always the <br/><span className="text-primary italic">perfect pour.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed mb-8 font-sans">
              We take our coffee as seriously as our food. Using premium artisan roasts, our baristas craft every cup with precision. Whether it's a strong morning espresso or a velvety flat white, it's guaranteed to hit the spot.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Location & Footer */}
      <footer id="location" className="bg-card border-t border-border pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
            
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="font-serif font-bold text-3xl text-foreground mb-6">The Corner Cafe.</h3>
                <p className="text-muted-foreground text-lg mb-8 max-w-md">
                  Your new favourite neighbourhood spot in Camira. Come for the Phat Foods, stay for the vibes.
                </p>
                <div className="flex items-center gap-4 mb-8">
                  <a href="#" className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <div className="px-4 py-2 rounded-full bg-background border border-border font-medium text-sm flex items-center gap-2">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    4.9 on Google
                  </div>
                </div>
              </div>
              
              <div className="bg-background rounded-2xl p-6 border border-border inline-block shadow-sm">
                <img src={cafeSearch} alt="Google Search Card" className="rounded-lg w-full max-w-[280px] object-cover" />
              </div>
            </div>

            <div className="lg:col-span-3 space-y-8">
              <div>
                <h4 className="font-bold text-foreground tracking-wide uppercase text-sm mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> Find Us
                </h4>
                <p className="text-muted-foreground font-medium">
                  Shop 6/320 Old Logan Rd,<br/>
                  Camira QLD 4300
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-foreground tracking-wide uppercase text-sm mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" /> Hours
                </h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex justify-between">
                    <span>Mon - Thu</span>
                    <span className="font-medium text-foreground">6am - 2pm</span>
                  </li>
                  <li className="flex justify-between text-primary font-medium">
                    <span>Fri - Sat</span>
                    <span>6am - Late</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-medium text-foreground">6am - 2pm</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4 bg-background rounded-3xl p-8 border border-border flex flex-col justify-center shadow-sm">
              <h4 className="font-serif font-bold text-2xl text-foreground mb-4">Hungry?</h4>
              <p className="text-muted-foreground mb-8">
                Join us for a meal or order delivery straight to your door. We're on Uber Eats for the Brisbane area.
              </p>
              <div className="space-y-3">
                <Button className="w-full rounded-full h-12 bg-foreground text-background hover:bg-foreground/90">
                  Book a Table
                </Button>
                <Button variant="outline" className="w-full rounded-full h-12 bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Order Uber Eats
                </Button>
              </div>
            </div>
            
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} The Corner Cafe. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
