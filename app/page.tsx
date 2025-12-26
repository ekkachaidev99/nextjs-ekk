import Image from "next/image";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BookingWidget } from "@/components/booking-widget";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Star, Shield, Clock } from "lucide-react";

async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (!token) return null;

  try {
    const decoded = jwt.verify(token.value, process.env.JWT_SECRET || "supersecretkey") as { userId: number };

    // Fetch fresh user data (optional, but good for names)
    const [rows] = await pool.query<RowDataPacket[]>("SELECT first_name, email FROM users WHERE id = ?", [decoded.userId]);
    const user = rows[0];

    if (!user) return null;

    return {
      firstName: user.first_name,
      email: user.email,
    };
  } catch (error) {
    return null;
  }
}

export default async function Home() {
  const user = await getUser();

  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground bg-background">
      <Navbar user={user} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          {/* Background Decorative Blob/Image */}
          <div className="absolute top-0 right-0 -z-10 w-2/3 h-full bg-secondary/30 rounded-bl-[100px] blur-3xl opacity-50" />

          <div className="container mx-auto px-4">
            <div className="text-center mb-12 max-w-3xl mx-auto space-y-6">
              <h1 className="text-5xl md:text-7xl font-serif text-primary tracking-tight leading-tight">
                Arrive in Style.<br />Start Relaxed.
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-light">
                Seamless airport transfers from Suvarnabhumi & Don Mueang to your Bangkok hotel.
              </p>
            </div>

            {/* Booking Widget Wrapper - Floating Effect */}
            <div className="relative z-10 -mb-24 md:-mb-32">
              <BookingWidget />
            </div>
          </div>
        </section>

        {/* Features / Why Choose Us Section */}
        <section className="pt-32 pb-20 bg-white">
          <div className="container mx-auto px-4 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4 p-6 rounded-2xl bg-secondary/10 hover:bg-secondary/20 transition-colors">
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-bold">Safe & Reliable</h3>
                <p className="text-muted-foreground">Professional drivers and insured vehicles for your peace of mind.</p>
              </div>
              <div className="space-y-4 p-6 rounded-2xl bg-secondary/10 hover:bg-secondary/20 transition-colors">
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-bold">On Time, Every Time</h3>
                <p className="text-muted-foreground">Flight tracking included. We wait for you, not the other way around.</p>
              </div>
              <div className="space-y-4 p-6 rounded-2xl bg-secondary/10 hover:bg-secondary/20 transition-colors">
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Star className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-bold">Premium Comfort</h3>
                <p className="text-muted-foreground">Clean, spacious vehicles ensuring a relaxing journey to your destination.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Visual / Info Section */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                {/* Placeholder for a nice car/city image using a colored block for now or Next Image placeholder */}
                <div className="absolute inset-0 bg-accent/20 flex items-center justify-center text-muted-foreground">
                  <span className="sr-only">Scenic View</span>
                  {/* Using a placeholder service or just a div color */}
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/40" />
                </div>
              </div>
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-serif text-foreground">
                  Experience the best of Bangkok Service.
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg">Fixed Prices</h4>
                      <p className="text-muted-foreground">No hidden fees or meter surprises. What you see is what you pay.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg">Your Personal Concierge</h4>
                      <p className="text-muted-foreground">Need a SIM card or water? Just ask our drivers.</p>
                    </div>
                  </div>
                  <div className="pt-4">
                    <Button size="lg" className="rounded-full px-8">
                      Book Your Ride <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
