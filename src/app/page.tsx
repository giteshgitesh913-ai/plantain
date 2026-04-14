import Link from "next/link";
import {
  Mountain,
  Compass,
  Map as MapIcon,
  ListChecks,
  Share2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20">
          <nav className="flex items-center justify-between mb-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Mountain className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Treknology</span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/auth/login"
                className="px-5 py-2.5 text-sm font-medium text-muted hover:text-white transition"
              >
                Log In
              </Link>
              <Link
                href="/auth/signup"
                className="px-5 py-2.5 text-sm font-medium bg-primary hover:bg-primary-hover text-white rounded-lg transition"
              >
                Get Started
              </Link>
            </div>
          </nav>

          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              Discover India, one trail at a time
            </div>
            <h1 className="text-5xl sm:text-7xl font-bold text-white leading-tight mb-6">
              Plan Your Next
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                {" "}Trek{" "}
              </span>
              With Confidence
            </h1>
            <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10">
              Explore treks, hikes, lakes, waterfalls and passes across India on
              a live map. Book with trusted organisers. Track completed journeys
              with photos. Share your itinerary with friends.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/explore"
                className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl text-lg transition flex items-center justify-center gap-2"
              >
                Open the Map
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/auth/signup"
                className="w-full sm:w-auto px-8 py-4 bg-card hover:bg-card-hover text-white font-semibold rounded-xl text-lg transition border border-border"
              >
                Create an Account
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything You Need for the Mountains
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              A complete companion for adventurers — from planning to memory.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MapIcon,
                title: "Live India Map",
                desc: "Zoom into any state and see trails coloured by landform — passes, peaks, lakes, waterfalls.",
                color: "text-primary",
                bg: "bg-primary/10",
              },
              {
                icon: Compass,
                title: "Trusted Organisers",
                desc: "Compare pricing, ratings and reviews of companies running each trek.",
                color: "text-success",
                bg: "bg-success/10",
              },
              {
                icon: ListChecks,
                title: "My Treks",
                desc: "Build a personal list, mark treks complete, and upload photos of the summit.",
                color: "text-accent",
                bg: "bg-accent/10",
              },
              {
                icon: Share2,
                title: "Share Itineraries",
                desc: "Design a map for your trip and share it with friends to collaborate.",
                color: "text-warning",
                bg: "bg-warning/10",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition group"
              >
                <div
                  className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}
                >
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            The mountains are calling.
          </h2>
          <p className="text-muted text-lg mb-10 max-w-xl mx-auto">
            Explore the live map, pick a trek, and start planning your next
            adventure in minutes.
          </p>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl text-lg transition"
          >
            Open the Map
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-muted text-sm">
          <p>&copy; {new Date().getFullYear()} All Rights Reserved by Vasudev Gitesh</p>
          <p className="mt-1 text-muted/60">Treknology — Plan Your Next Adventure</p>
        </div>
      </footer>
    </div>
  );
}
