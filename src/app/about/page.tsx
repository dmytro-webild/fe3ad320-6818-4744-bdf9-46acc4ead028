"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import Link from "next/link";
import { History, Shield, Award, Hammer, Zap, TrendingDown, Percent, Wallet, Users, MapPin, Heart, Star } from "lucide-react";

export default function AboutPage() {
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
        { label: "About Us", href: "/about" },
        { label: "Combo Packages", href: "/combos" },
        { label: "Contact", href: "/" },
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
        { label: "Contact Us", href: "/" },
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

      <div id="about" data-section="about" className="mx-auto px-4 md:px-6">
        <MetricSplitMediaAbout
          title="About Sekar Fitness Equipments"
          description="We are dedicated to providing premium quality, durable, and affordable fitness equipment. For over 5 years, we've been the trusted choice for serious gym users, bodybuilders, and fitness enthusiasts across India. Our mission is to make professional-grade equipment accessible to everyone."
          tag="Our Story"
          tagIcon={History}
          tagAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-team-photo-in-a-modern-fitn-1773990083293-dc029f02.png"
          imageAlt="Sekar Fitness Team"
          mediaAnimation="blur-reveal"
          metricsAnimation="slide-up"
          useInvertedBackground={false}
          metrics={[
            {
              value: "1000+",
              title: "Happy Customers",
            },
            {
              value: "5+",
              title: "Years of Service",
            },
            {
              value: "100%",
              title: "Satisfaction Guarantee",
            },
          ]}
        />
      </div>

      <div id="why-choose-us" data-section="why-choose-us" className="mx-auto px-4 md:px-6">
        <FeatureBento
          title="Why Choose Sekar Fitness?"
          description="We're committed to delivering premium quality, durability, and value that exceeds expectations"
          tag="Our Promise"
          tagIcon={Shield}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="blur-reveal"
          features={[
            {
              title: "Premium Quality Materials",
              description: "Made from high-grade cast iron and rubber coating for maximum durability and performance",
              bentoComponent: "icon-info-cards",
              items: [
                {
                  icon: Award,
                  label: "Certified",
                  value: "ISO Standards",
                },
                {
                  icon: Shield,
                  label: "Tested",
                  value: "Quality Assured",
                },
                {
                  icon: Zap,
                  label: "Performance",
                  value: "Built to Last",
                },
              ],
            },
            {
              title: "Durable & Long Lasting",
              description: "Our equipment withstands intensive use in both home and commercial gym environments",
              bentoComponent: "3d-stack-cards",
              items: [
                {
                  icon: Hammer,
                  title: "Expert Crafted",
                  subtitle: "Precision Engineering",
                  detail: "Each piece built with meticulous attention to detail",
                },
                {
                  icon: Zap,
                  title: "Proven Durability",
                  subtitle: "5+ Year Warranty",
                  detail: "Trusted by thousands of satisfied customers",
                },
                {
                  icon: Shield,
                  title: "Heavy Duty Design",
                  subtitle: "Professional Grade",
                  detail: "Handles extreme loads and daily intensive use",
                },
              ],
            },
            {
              title: "Affordable Pricing",
              description: "Premium quality at competitive prices with flexible combo packages and discounts",
              bentoComponent: "icon-info-cards",
              items: [
                {
                  icon: TrendingDown,
                  label: "Best Prices",
                  value: "Guaranteed",
                },
                {
                  icon: Percent,
                  label: "Discounts",
                  value: "Up to 30%",
                },
                {
                  icon: Wallet,
                  label: "Value",
                  value: "Unbeatable",
                },
              ],
            },
            {
              title: "Trusted Local Brand",
              description: "5 years of excellence serving fitness enthusiasts across India",
              bentoComponent: "3d-stack-cards",
              items: [
                {
                  icon: Users,
                  title: "1000+ Customers",
                  subtitle: "Growing Daily",
                  detail: "Join our fitness community today",
                },
                {
                  icon: MapPin,
                  title: "Local Support",
                  subtitle: "Available Nationwide",
                  detail: "Fast delivery and responsive service",
                },
                {
                  icon: Heart,
                  title: "Customer First",
                  subtitle: "Your Satisfaction",
                  detail: "100% satisfaction guarantee on all products",
                },
              ],
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials" className="mx-auto px-4 md:px-6">
        <TestimonialCardFive
          title="Customer Reviews"
          description="Real testimonials from real customers who trust Sekar Fitness"
          tag="Happy Customers"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",
              name: "Rajesh Kumar",
              date: "2 weeks ago",
              title: "Exceeded Expectations",
              quote: "Best gym equipment investment I've made. The quality is exceptional and durability is unmatched. Highly recommended!",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-male--1773990081752-7024099c.png",
              avatarAlt: "Rajesh Kumar",
            },
            {
              id: "2",
              name: "Priya Sharma",
              date: "1 month ago",
              title: "Perfect for Home Gym",
              quote: "Purchased the advanced combo package. Setup was easy and the equipment is top-notch. Worth every rupee!",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-femal-1773990081334-ec8cfe5a.png",
              avatarAlt: "Priya Sharma",
            },
            {
              id: "3",
              name: "Amit Patel",
              date: "1 month ago",
              title: "Professional Grade Quality",
              quote: "Running a commercial gym for 3 years now. Sekar's equipment has proven to be the most durable and reliable investment.",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-male--1773990082774-c916fc8c.png",
              avatarAlt: "Amit Patel",
            },
            {
              id: "4",
              name: "Ananya Singh",
              date: "6 weeks ago",
              title: "Great Customer Service",
              quote: "Excellent product quality combined with fantastic customer support. They answered all my questions promptly.",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-femal-1773990082027-eeb2f389.png",
              avatarAlt: "Ananya Singh",
            },
            {
              id: "5",
              name: "Vikram Reddy",
              date: "2 months ago",
              title: "Outstanding Value",
              quote: "Comparing with other brands, Sekar offers the best value for money. Combo deals are fantastic!",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-male--1773990081646-315f7cc4.png",
              avatarAlt: "Vikram Reddy",
            },
            {
              id: "6",
              name: "Neha Gupta",
              date: "2 months ago",
              title: "Impressed with Durability",
              quote: "Using Sekar equipment for 1.5 years now. No wear and tear whatsoever. Premium quality confirmed!",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-femal-1773990083474-d3fbc427.png",
              avatarAlt: "Neha Gupta",
            },
          ]}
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