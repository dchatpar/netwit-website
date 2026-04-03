import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Calendar, MapPin, Clock, Users, Video, Mic, Coffee, ArrowUpRight } from "lucide-react";

const upcomingEvents = [
  {
    title: "AI Automation Masterclass",
    type: "Virtual Workshop",
    date: "March 15, 2025",
    time: "10:00 AM - 2:00 PM PST",
    location: "Online (Zoom)",
    description: "A 4-hour intensive workshop covering the fundamentals of AI agent design, deployment, and optimization. Perfect for operations leaders and decision-makers.",
    spots: 50,
    registered: 38,
    tags: ["AI Agents", "Automation", "Strategy"],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  },
  {
    title: "Netwit Connect: Vancouver",
    type: "In-Person Meetup",
    date: "March 22, 2025",
    time: "6:00 PM - 9:00 PM PST",
    location: "Vancouver, BC",
    description: "Join fellow business leaders for an evening of networking, demos, and discussions about AI in the Vancouver tech scene. Refreshments provided.",
    spots: 40,
    registered: 31,
    tags: ["Networking", "Demos", "Community"],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  },
  {
    title: "AI for Healthcare Roundtable",
    type: "Industry Event",
    date: "April 5, 2025",
    time: "11:00 AM - 1:00 PM PST",
    location: "Online (Zoom)",
    description: "A focused discussion on AI automation in healthcare. We&apos;ll cover patient intake automation, appointment optimization, and compliance considerations.",
    spots: 25,
    registered: 19,
    tags: ["Healthcare", "Compliance", "Best Practices"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
  },
];

const pastEvents = [
  {
    title: "Agentic AI Summit 2025",
    type: "Conference",
    date: "January 20, 2025",
    attendees: 250,
    location: "San Francisco + Virtual",
  },
  {
    title: "AI Automation Bootcamp",
    type: "Workshop",
    date: "December 10, 2024",
    attendees: 85,
    location: "Online",
  },
  {
    title: "Netwit Connect: Toronto",
    type: "Meetup",
    date: "November 15, 2024",
    attendees: 45,
    location: "Toronto, ON",
  },
];

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Events</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Learn, Connect, and
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Grow with Netwit
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                Join our workshops, masterclasses, and community events to learn how AI automation can transform your business operations.
              </p>
              <Link href="#upcoming">
                <Button size="lg">
                  View Upcoming Events
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </section>

        {/* Event Types */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Event Types</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  How You Can Join
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-3 gap-8">
              <AnimatedSection delay={100}>
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-6">
                    <Video className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold font-[var(--font-syne)] text-slate-900 mb-3">
                    Virtual Events
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Attend from anywhere in the world. Interactive workshops and masterclasses with live Q&A and hands-on exercises.
                  </p>
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                    <Video className="w-4 h-4" />
                    <span>Zoom / Teams</span>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold font-[var(--font-syne)] text-slate-900 mb-3">
                    In-Person Meetups
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Network with fellow business leaders and AI enthusiasts. Refreshments and demos at local venues.
                  </p>
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                    <MapPin className="w-4 h-4" />
                    <span>Vancouver, Toronto, NYC</span>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={300}>
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-teal-100 flex items-center justify-center mx-auto mb-6">
                    <Mic className="w-8 h-8 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold font-[var(--font-syne)] text-slate-900 mb-3">
                    Industry Roundtables
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Deep-dive discussions on AI in specific industries. Healthcare, Legal, Real Estate, and more.
                  </p>
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                    <Coffee className="w-4 h-4" />
                    <span>Expert-Led</span>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section id="upcoming" className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Save the Date</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  Upcoming Events
                </h2>
              </div>
            </AnimatedSection>
            <div className="space-y-8">
              {upcomingEvents.map((event, index) => (
                <AnimatedSection key={event.title} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-300 transition-colors">
                    <div className="grid md:grid-cols-3 gap-0">
                      <div
                        className="h-48 md:h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${event.image})` }}
                      />
                      <div className="md:col-span-2 p-8">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <Badge variant="blue">{event.type}</Badge>
                          {event.tags.map((tag) => (
                            <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-3">
                          {event.title}
                        </h3>
                        <p className="text-slate-600 mb-6">
                          {event.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 mb-6">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{event.location}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="text-sm">
                            <span className="font-semibold text-slate-900">{event.registered}</span>
                            <span className="text-slate-500"> / {event.spots} spots filled</span>
                            <div className="w-32 h-2 bg-slate-100 rounded-full mt-1">
                              <div
                                className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full"
                                style={{ width: `${(event.registered / event.spots) * 100}%` }}
                              />
                            </div>
                          </div>
                          <a href={`mailto:events@netwit.ca?subject=Registration: ${event.title}`}>
                            <Button>
                              Register Now
                              <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Past Events */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Archive</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  Past Events
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-3 gap-6">
              {pastEvents.map((event, index) => (
                <AnimatedSection key={event.title} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline">{event.type}</Badge>
                    </div>
                    <h3 className="font-bold font-[var(--font-syne)] text-slate-900 mb-2">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                      <span>{event.date}</span>
                      <span>•</span>
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Users className="w-4 h-4" />
                      <span>{event.attendees} attendees</span>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Host an Event */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-8 md:p-12 text-center text-white">
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] mb-4">
                  Want to Host a Private Event?
                </h2>
                <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                  We offer private workshops and training sessions for organizations looking to upskill their teams on AI automation. Custom content available.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="mailto:events@netwit.ca?subject=Private Event Inquiry">
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90">
                      Contact Our Events Team
                      <ArrowUpRight className="ml-2 w-5 h-5" />
                    </Button>
                  </a>
                  <Link href="/contact">
                    <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                      Talk to Sales
                    </Button>
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
