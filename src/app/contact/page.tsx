"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Shop", id: "shop" },
    { name: "Combos", id: "combos" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  const footerColumns = [
    {
      title: "Products",
      items: [
        { label: "Dumbbells", href: "/" },
        { label: "Weight Plates", href: "/" },
        { label: "Barbells & Rods", href: "/" },
        { label: "Kettlebells", href: "/" },
        { label: "Benches & Racks", href: "/" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/" },
        { label: "Combo Packages", href: "/" },
        { label: "Contact", href: "/contact" },
        { label: "Blog", href: "/" },
        { label: "Careers", href: "/" },
      ],
    },
    {
      title: "Support",
      items: [
        { label: "FAQ", href: "/" },
        { label: "Warranty", href: "/" },
        { label: "Returns", href: "/" },
        { label: "Shipping", href: "/" },
        { label: "Payment Methods", href: "/" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "/" },
        { label: "Terms & Conditions", href: "/" },
        { label: "Return Policy", href: "/" },
        { label: "Shipping Policy", href: "/" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="compact"
      sizing="largeSmall"
      background="circleGradient"
      cardStyle="glass-depth"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple navItems={navItems} brandName="SEKAR FITNESS" />
      </div>

      <div id="contact-hero" data-section="contact-hero" className="mx-auto px-4 md:px-6">
        <section className="py-12 md:py-20 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-12">
              Have questions about our premium gym equipment? We're here to help. Reach out to our team anytime.
            </p>
          </div>
        </section>
      </div>

      <div id="contact-info" data-section="contact-info" className="mx-auto px-4 md:px-6">
        <section className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-cta/10 mb-4">
              <Mail className="w-8 h-8 text-primary-cta" />
            </div>
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <p className="text-foreground/70">support@sekarfitness.com</p>
            <p className="text-foreground/70">sales@sekarfitness.com</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-cta/10 mb-4">
              <Phone className="w-8 h-8 text-primary-cta" />
            </div>
            <h3 className="text-xl font-bold mb-2">Phone</h3>
            <p className="text-foreground/70">+91 98765 43210</p>
            <p className="text-foreground/70">+91 98765 43211</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-cta/10 mb-4">
              <MapPin className="w-8 h-8 text-primary-cta" />
            </div>
            <h3 className="text-xl font-bold mb-2">Location</h3>
            <p className="text-foreground/70">Bangalore, India</p>
            <p className="text-foreground/70">Available Nationwide</p>
          </div>
        </section>
      </div>

      <div id="cta-section" data-section="cta-section" className="mx-auto px-4 md:px-6">
        <ContactCenter
          tag="Ready to Transform"
          title="Upgrade Your Fitness Setup Today"
          description="Join 1000+ satisfied customers and experience premium fitness equipment. Shop now with secure checkout and fast delivery across India."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email for updates"
          buttonText="Shop Premium Equipment"
          termsText="By clicking Shop Now you're confirming that you agree with our Terms and Conditions."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={footerColumns}
          copyrightText="© 2024 Sekar Fitness Equipments. All rights reserved. Premium Quality Gym Equipment for Home & Commercial Use."
        />
      </div>
    </ThemeProvider>
  );
}