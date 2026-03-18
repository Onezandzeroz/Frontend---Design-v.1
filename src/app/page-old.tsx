'use client';
import { LatestPostsBlock } from '@/components/strapi/ContentBlocks';
import { FeaturedCaseStudiesBlock } from '@/components/strapi/ContentBlocks';
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Home, 
  Users, 
  Wrench, 
  Zap, 
  Droplets, 
  Factory, 
  FileText, 
  Phone,
  Star,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function HomePage() {
  const services = [
    {
      icon: Home,
      title: "Boligventilation",
      description: "Professionelle ventilationsløsninger til private boliger",
      href: "/services/boligventilation",
      image: "/images/residential-ventilation.jpg"
    },
    {
      icon: Users,
      title: "Komfortventilation",
      description: "Optimal komfort og indeklima for enhver bygning",
      href: "/services/komfortventilation",
      image: "/images/ventilation-control.jpg"
    },
    {
      icon: Factory,
      title: "Industriventilation",
      description: "Avancerede ventilationsanlæg til industrielle formål",
      href: "/services/industriventilation",
      image: "/images/industrial-ventilation.jpg"
    },
    {
      icon: Zap,
      title: "Energioptimering",
      description: "Reducer energiforbruget med smarte ventilationsløsninger",
      href: "/services/energioptimering",
      image: "/images/ventilation-control.jpg"
    },
    {
      icon: Droplets,
      title: "Affugtning & Befugtning",
      description: "Fugtkontrol for optimalt indeklima",
      href: "/services/affugtning-befugtning",
      image: "/images/ventilation-installation.jpg"
    },
    {
      icon: FileText,
      title: "Projektering",
      description: "Skræddersyede projekter fra start til slut",
      href: "/services/projektering",
      image: "/images/ventilation-installation.jpg"
    }
  ];

  const testimonials = [
    {
      name: "Hotel Haraldskær",
      company: "Hotel & Erhverv",
      content: "Deber Ventilation har leveret en professionel løsning der perfekt imødekommer vores komplekse ventilationsbehov på hotellet.",
      rating: 5,
      year: "2023"
    },
    {
      name: "Region Syddanmark",
      company: "Sygehus",
      content: "Deber Ventilation har demonstreret høj ekspertise i kompleks sygehusventilation med strenge krav til luftkvalitet.",
      rating: 5,
      year: "2025"
    },
    {
      name: "Chr. Hansen (Novonesis)",
      company: "Laboratorium",
      content: "En teknisk avanceret løsning der sikrer både sikkerhed og effektivitet i vores laboratorier.",
      rating: 5,
      year: "2025"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-visible">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://airmec.co.uk/images/42.jpg"
            alt="Modern ventilation system installation - Professional ventilation solutions by Deber Ventilation"
            className="w-full h-full object-cover object-top"
            style={{ position: 'absolute', inset: 0 }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-6 lg:py-8">
          <div className="max-w-5xl mx-auto text-center">
            {/* Main Heading */}
            <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold mb-4 text-white leading-tight">
              Vi sikrer det gode 
              <span className="tech-gradient-text bg-clip-text text-transparent block">indeklima</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-sm lg:text-base text-white/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              Professionelle ventilationsløsninger fra simple udsugningsanlæg til avancerede 
              komfort- og industrisanlæg
            </p>
            
            {/* Key Benefits */}
            <div className="grid grid-cols-3 gap-2 mb-6 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-2">
                <div className="text-xl font-bold text-white mb-0">45+</div>
                <div className="text-white/80 text-xs">års erfaring</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-2">
                <div className="text-xl font-bold text-white mb-0">1000+</div>
                <div className="text-white/80 text-xs">tilfredse kunder</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-2">
                <div className="text-xl font-bold text-white mb-0">24/7</div>
                <div className="text-white/80 text-xs">service</div>
              </div>
            </div>
            
            {/* Call-to-Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-4">
              <Button size="sm" className="text-sm px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 transform transition-all duration-200 hover:scale-105 active:scale-95">
                Få et uforpligtende tilbud
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-4 opacity-80">
              <div className="text-white/70 text-xs">Certificeret ventilationsvirksomhed</div>
              <div className="text-white/70 text-xs">•</div>
              <div className="text-white/70 text-xs">Medlem af brancheforeningen</div>
              <div className="text-white/70 text-xs">•</div>
              <div className="text-white/70 text-xs font-medium">Erfaring siden 1976</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Deber Ventilation
            </h2>
            <p className="max-w-2xl mx-auto">
              Med speciale i ventilation siden 1976, leverer vi kvalitetsløsninger hvor 
              præcision, pålidelighed og overholdelse af aftaler er i centrum.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto items-start">
            {[
              "Sundere Indeklima",
              "Øget ejendomsværdi", 
              "Energibesparelse"
            ].map((benefit, index) => {
              const isMiddle = index === 1;
              return (
                <div 
                  key={index} 
                  className={`flex items-center space-x-4 p-8 bg-card border border-border ${
                    isMiddle ? '-mt-4' : 'mt-4'
                  }`}
                >
                  <CheckCircle 
                    className={`${
                      isMiddle ? 'h-10 w-10' : 'h-8 w-8'
                    } text-primary flex-shrink-0`} 
                  />
                  <span className={`font-medium ${
                    isMiddle ? 'text-xl' : 'text-lg'
                  }`}>{benefit}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise and Services Combined */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Vores ekspertise og services
              </h2>
              <p className="max-w-3xl mx-auto">
                Vi leverer skræddersyede ventilationsløsninger til alle behov - fra små 
                boliganlæg til komplekse industrielle installationer med avanceret styring.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              {/* Service Areas */}
              <div className="lg:col-span-2">
                <h3 className="text-xl font-semibold mb-6">Vores kerneområder</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Boligventilation",
                      description: "Optimalt indeklima i private boliger",
                      icon: Home
                    },
                    {
                      title: "Komfortventilation", 
                      description: "Avancerede systemer til erhverv",
                      icon: Users
                    },
                    {
                      title: "Industriventilation",
                      description: "Specialløsninger til industri",
                      icon: Factory
                    },
                    {
                      title: "Energioptimering",
                      description: "Effektive og besparende løsninger",
                      icon: Zap
                    },
                    {
                      title: "Affugtning & Befugtning",
                      description: "Præcis klimastyring",
                      icon: Droplets
                    },
                    {
                      title: "Projektering",
                      description: "Komplet rådgivning og planlægning",
                      icon: FileText
                    }
                  ].map((service, index) => {
                    const Icon = service.icon;
                    return (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <Icon className="h-5 w-5 text-primary" />
                            <div>
                              <h4 className="font-medium">{service.title}</h4>
                              <p className="text-sm">{service.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
              
              {/* Company Heritage */}
              <div>
                <h3 className="text-xl font-semibold mb-6">Vores historie</h3>
                <Card>
                  <CardContent className="p-6">
                    <p className="mb-4">
                      Stiftet i 1976 af ingeniør Bent Deber og smed Henry Pedersen. 
                      Gennem generationer har vi opbygget en virksomhed baseret på 
                      faglig stolthed og kundetilfredshed.
                    </p>
                    <div className="space-y-2">
                      {["Stiftet 1976", "Familiedrevet", "45+ års erfaring", "Fortsat udvikling"].map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            {/* Technical Capabilities */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Teknisk ekspertise</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Balanceret ventilation", "Komplet automatik", "Lydoptimering", "Energibesparelse"].map((capability, idx) => (
                  <div key={idx} className="text-center">
                    <CheckCircle className="h-6 w-6 text-primary mx-auto mb-2" />
                    <span className="text-sm">{capability}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* LATEST NEWS SECTION - ADDED FROM STRAPI */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Seneste nyt
            </h2>
            <p className="max-w-2xl mx-auto">
              Hold dig opdateret med vores seneste projekter, branchenyheder og virksomhedsinformation.
            </p>
          </div>
          
          {/* Using the LatestPostsBlock from Strapi */}
          <LatestPostsBlock />
          
          <div className="text-center mt-8">
            <Link href="/blog">
              <Button size="lg" className="px-10 py-4 !bg-[#276084] border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white active:bg-yellow-600 active:border-yellow-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Se alle nyheder
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Hvad vores kunder siger
            </h2>
            <p className="max-w-2xl mx-auto">
              Tilfredse kunder er vores bedste anbefaling.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.company}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="italic">"{testimonial.content}"</p>
                  <div className="mt-4">
                    <Badge variant="outline">{testimonial.year}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* FEATURED PROJECTS SECTION - ADDED FROM STRAPI */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Udvalgte projekter
            </h2>
            <p className="max-w-2xl mx-auto">
              Gennem årene har vi gennemført adskillige spændende projekter for både private 
              og erhvervskunder. Her viser vi et udvalg af vores seneste referencer.
            </p>
          </div>
          
          {/* Using the FeaturedCaseStudiesBlock from Strapi */}
          <FeaturedCaseStudiesBlock />
          
          <div className="text-center mt-8">
            <Link href="/about/cases">
              <Button size="lg" className="px-10 py-4 !bg-[#276084] border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white active:bg-yellow-600 active:border-yellow-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Se alle projekter
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Kontakt os i dag
            </h2>
            <p className="mb-8 max-w-2xl mx-auto">
              Har du brug for professionel rådgivning om ventilation? 
              Vi står klar til at hjælpe dig med den optimale løsning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8 py-3">
                <Phone className="mr-2 h-5 w-5" />
                Ring til os
              </Button>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="px-8 py-3">
                  <FileText className="mr-2 h-5 w-5" />
                  Kontaktformular
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}