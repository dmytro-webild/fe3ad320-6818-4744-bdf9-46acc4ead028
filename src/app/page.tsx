"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import PricingCardTwo from "@/components/sections/pricing/PricingCardTwo";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import {
  Sparkles,
  Award,
  Zap,
  Shield,
  Dumbbell,
  CheckCircle,
  Star,
  HelpCircle,
  Hammer,
  TrendingDown,
  Percent,
  Wallet,
  Users,
  MapPin,
  Heart,
  History,
} from "lucide-react";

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
      { label: "Dumbbells", href: "/shop" },
      { label: "Weight Plates", href: "/shop" },
      { label: "Barbells & Rods", href: "/shop" },
      { label: "Kettlebells", href: "/shop" },
      { label: "Benches & Racks", href: "/shop" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: "/" },
      { label: "Combo Packages", href: "/" },
      { label: "Contact", href: "/" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "FAQ", href: "/" },
      { label: "Warranty", href: "#" },
      { label: "Returns", href: "#" },
      { label: "Shipping", href: "#" },
      { label: "Payment Methods", href: "#" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms & Conditions", href: "#" },
      { label: "Return Policy", href: "#" },
      { label: "Shipping Policy", href: "#" },
      { label: "Contact Us", href: "/" },
    ],
  },
];

export default function HomePage() {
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

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Build Strength. Build Legacy."
          description="Premium Quality Gym Equipment for Home & Commercial Use. Experience the difference with durable, professional-grade fitness equipment trusted by serious gym users and bodybuilders worldwide."
          background={{ variant: "radial-gradient" }}
          kpis={[
            { value: "1000+", label: "Happy Customers" },
            { value: "5 Years", label: "Excellence" },
            { value: "100%", label: "Durability" },
          ]}
          enableKpiAnimation={true}
          tag="Premium Fitness Solutions"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Shop Now", href: "/shop" },
            { text: "View Combos", href: "/shop" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-gym-equipment-display-featu-1773990081224-2d54c960.png?_wi=1"
          mediaAnimation="blur-reveal"
          imagePosition="right"
          imageAlt="Premium gym equipment showcase"
        />
      </div>

      <div id="categories" data-section="categories">
        <ProductCardFour
          title="Product Categories"
          description="Browse our extensive range of premium fitness equipment across all categories"
          tag="Shop by Category"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "dumbbells",
              name: "Rubber Coated Hex Dumbbells",
              price: "₹499 - ₹2,999",
              variant: "5kg - 50kg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/set-of-colorful-rubber-coated-hexagonal--1773990081737-286f8db1.png?_wi=1",
              imageAlt: "Hex Dumbbells Collection",
            },
            {
              id: "plates",
              name: "Cast Iron Weight Plates",
              price: "₹399 - ₹1,999",
              variant: "1kg - 25kg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/stack-of-cast-iron-weight-plates-in-vari-1773990082669-27b8ea16.png?_wi=1",
              imageAlt: "Weight Plates Collection",
            },
            {
              id: "barbells",
              name: "Olympic Rods & Barbells",
              price: "₹1,499 - ₹4,999",
              variant: "6ft / 7ft",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/olympic-barbells-and-rods-in-6ft-and-7ft-1773990083690-260612b1.png?_wi=1",
              imageAlt: "Olympic Barbells",
            },
            {
              id: "kettlebells",
              name: "Kettlebells & Mats",
              price: "₹799 - ₹3,499",
              variant: "4kg - 32kg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/collection-of-cast-iron-kettlebells-in-v-1773990081964-97ab9aec.png?_wi=1",
              imageAlt: "Kettlebells Range",
            },
            {
              id: "benches",
              name: "Multi-Function Benches",
              price: "₹2,999 - ₹9,999",
              variant: "Flat / FID / 6-in-1",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-weight-benches-including-flat-be-1773990081899-e6c81219.png",
              imageAlt: "Gym Benches",
            },
            {
              id: "accessories",
              name: "Fitness Accessories",
              price: "₹199 - ₹1,499",
              variant: "Ropes, Straps, Grips",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/fitness-accessories-display-including-re-1773990081592-ef270ef6.png",
              imageAlt: "Fitness Accessories",
            },
          ]}
        />
      </div>

      <div id="featured-products" data-section="featured-products">
        <ProductCardFour
          title="Featured Products"
          description="Our bestselling, premium-quality equipment trusted by fitness enthusiasts"
          tag="Best Sellers"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[{ text: "View All Products", href: "/shop" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          gridVariant="bento-grid"
          products={[
            {
              id: "hex-dumbbells-20kg",
              name: "Rubber Coated Hex Dumbbells 20kg",
              price: "₹1,499",
              variant: "Premium Grade",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/single-premium-20kg-rubber-coated-hex-du-1773990081984-74e6a1f9.png?_wi=1",
              imageAlt: "20kg Hex Dumbbells",
            },
            {
              id: "cast-iron-plates-25kg",
              name: "Cast Iron Plates 25kg",
              price: "₹999 Per Plate",
              variant: "Price Per KG: ₹39.96",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-cast-iron-25kg-weight-plate-disp-1773990082431-da552b04.png?_wi=1",
              imageAlt: "Cast Iron Weight Plates",
            },
            {
              id: "olympic-rod",
              name: "Olympic Rod 7ft",
              price: "₹2,999",
              variant: "20kg Capacity",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-7ft-olympic-barbell-rod-displaye-1773990084883-9c7b0f1d.png?_wi=1",
              imageAlt: "Olympic Barbell Rod",
            },
            {
              id: "kettlebell-16kg",
              name: "Cast Iron Kettlebell 16kg",
              price: "₹1,299",
              variant: "Professional Quality",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/single-premium-16kg-cast-iron-kettlebell-1773990081880-d9e25b03.png?_wi=1",
              imageAlt: "16kg Kettlebell",
            },
            {
              id: "flat-bench",
              name: "Heavy Duty Flat Bench",
              price: "₹3,999",
              variant: "Max Load: 300kg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-heavy-duty-flat-weight-bench-in--1773990081800-923fa885.png?_wi=1",
              imageAlt: "Flat Weight Bench",
            },
            {
              id: "fid-bench",
              name: "FID Weight Bench",
              price: "₹5,999",
              variant: "Incline / Decline / Flat",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-fid-flat-incline-decline-adjusta-1773990082477-2855fdb5.png?_wi=1",
              imageAlt: "FID Adjustable Bench",
            },
          ]}
        />
      </div>

      <div id="combo-packages" data-section="combo-packages">
        <PricingCardTwo
          title="Premium Combo Packages"
          description="Complete home gym setups with exclusive discounts. Everything you need to build your perfect fitness space."
          tag="Combo Savings"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[{ text: "View All Combos", href: "/shop" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          plans={[
            {
              id: "beginner-combo",
              badge: "STARTER",
              badgeIcon: Dumbbell,
              price: "₹8,999",
              subtitle: "Perfect for beginners",
              buttons: [{ text: "Buy Now", href: "/shop" }],
              features: [
                "20kg Hex Dumbbells Set",
                "25kg Weight Plates (50kg total)",
                "Olympic Rod 6ft",
                "Exercise Mat",
                "Resistance Bands",
              ],
            },
            {
              id: "advanced-combo",
              badge: "POPULAR",
              badgeIcon: Sparkles,
              price: "₹24,999",
              subtitle: "For serious bodybuilders",
              buttons: [{ text: "Buy Now", href: "/shop" }],
              features: [
                "Complete Dumbbell Set (5-50kg)",
                "100kg Weight Plates",
                "Olympic Rod 7ft (Premium)",
                "FID Bench",
                "Kettlebell Set (8-32kg)",
                "Resistance Bands Pro Kit",
              ],
            },
            {
              id: "full-gym-combo",
              badge: "PREMIUM",
              badgeIcon: Award,
              price: "₹49,999",
              subtitle: "Complete commercial setup",
              buttons: [{ text: "Buy Now", href: "/shop" }],
              features: [
                "Full Dumbbell Range (5-50kg)",
                "200kg Weight Plates Premium",
                "Squat Rack with Safety",
                "20-in-1 Multi-Function Bench",
                "Complete Cable System",
                "Professional Kettlebell Set",
                "Premium Accessory Kit",
              ],
            },
          ]}
        />
      </div>

      <div id="why-choose-us" data-section="why-choose-us">
        <FeatureBento
          title="Why Choose Sekar Fitness?"
          description="We're committed to delivering premium quality, durability, and value that exceeds expectations"
          tag="Our Promise"
          tagIcon={Shield}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="blur-reveal"
          features={[
            {
              title: "Premium Quality Materials",
              description:
                "Made from high-grade cast iron and rubber coating for maximum durability and performance",
              bentoComponent: "icon-info-cards",
              items: [
                { icon: Award, label: "Certified", value: "ISO Standards" },
                { icon: Shield, label: "Tested", value: "Quality Assured" },
                { icon: Zap, label: "Performance", value: "Built to Last" },
              ],
            },
            {
              title: "Durable & Long Lasting",
              description:
                "Our equipment withstands intensive use in both home and commercial gym environments",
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
              description:
                "Premium quality at competitive prices with flexible combo packages and discounts",
              bentoComponent: "icon-info-cards",
              items: [
                {
                  icon: TrendingDown,
                  label: "Best Prices",
                  value: "Guaranteed",
                },
                { icon: Percent, label: "Discounts", value: "Up to 30%" },
                { icon: Wallet, label: "Value", value: "Unbeatable" },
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

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Elite Athletes"
          description="Professional bodybuilders, fitness trainers, and gym owners choose Sekar for premium quality"
          tag="Trusted Partners"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Gold's Gym",
            "Fitness First",
            "Anytime Fitness",
            "Prime Fitness",
            "Elite Gym",
            "Power House Gym",
            "Muscle Factory",
            "Iron Paradise",
          ]}
          showCard={true}
          speed={40}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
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
              quote:
                "Best gym equipment investment I've made. The quality is exceptional and durability is unmatched. Highly recommended!",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-male--1773990081752-7024099c.png",
              avatarAlt: "Rajesh Kumar",
            },
            {
              id: "2",
              name: "Priya Sharma",
              date: "1 month ago",
              title: "Perfect for Home Gym",
              quote:
                "Purchased the advanced combo package. Setup was easy and the equipment is top-notch. Worth every rupee!",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-femal-1773990081334-ec8cfe5a.png",
              avatarAlt: "Priya Sharma",
            },
            {
              id: "3",
              name: "Amit Patel",
              date: "1 month ago",
              title: "Professional Grade Quality",
              quote:
                "Running a commercial gym for 3 years now. Sekar's equipment has proven to be the most durable and reliable investment.",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-male--1773990082774-c916fc8c.png",
              avatarAlt: "Amit Patel",
            },
            {
              id: "4",
              name: "Ananya Singh",
              date: "6 weeks ago",
              title: "Great Customer Service",
              quote:
                "Excellent product quality combined with fantastic customer support. They answered all my questions promptly.",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-femal-1773990082027-eeb2f389.png",
              avatarAlt: "Ananya Singh",
            },
            {
              id: "5",
              name: "Vikram Reddy",
              date: "2 months ago",
              title: "Outstanding Value",
              quote:
                "Comparing with other brands, Sekar offers the best value for money. Combo deals are fantastic!",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-male--1773990081646-315f7cc4.png",
              avatarAlt: "Vikram Reddy",
            },
            {
              id: "6",
              name: "Neha Gupta",
              date: "2 months ago",
              title: "Impressed with Durability",
              quote:
                "Using Sekar equipment for 1.5 years now. No wear and tear whatsoever. Premium quality confirmed!",
              tag: "Verified Purchase",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-headshot-of-an-indian-femal-1773990083474-d3fbc427.png",
              avatarAlt: "Neha Gupta",
            },
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Everything you need to know about our products and services"
          tag="Help & Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "1",
              title: "What makes Sekar Fitness equipment premium quality?",
              content:
                "Our equipment is crafted from high-grade cast iron with professional-grade rubber coating. Every product undergoes rigorous quality testing to ensure durability and performance standards. We've been serving fitness enthusiasts for 5+ years with an excellent reputation.",
            },
            {
              id: "2",
              title: "Do you offer home delivery?",
              content:
                "Yes! We deliver across India. All orders are carefully packaged and shipped with tracking. Delivery times vary by location but typically range from 3-7 business days.",
            },
            {
              id: "3",
              title: "What is your warranty policy?",
              content:
                "All our fitness equipment comes with a comprehensive 5-year warranty against manufacturing defects. We also offer a 30-day money-back guarantee if you're not completely satisfied.",
            },
            {
              id: "4",
              title: "Can I return products if not satisfied?",
              content:
                "Absolutely! We offer a hassle-free 30-day return policy. If you're not satisfied with your purchase, simply contact us and we'll arrange a return and full refund.",
            },
            {
              id: "5",
              title: "How can I pay for my order?",
              content:
                "We accept multiple payment methods including Razorpay, Stripe, bank transfers, and card payments. All transactions are secure and encrypted for your safety.",
            },
            {
              id: "6",
              title: "What's included in the combo packages?",
              content:
                "Each combo package is carefully curated with a specific purpose. Check the product page for exact contents. Beginner combos include basic equipment, Advanced combos include more variety, and Full Gym combos include everything for a complete commercial setup.",
            },
            {
              id: "7",
              title: "Do you offer bulk discounts?",
              content:
                "Yes! We offer special pricing for bulk orders and commercial gym setups. Contact our sales team at support@sekarfitness.com for custom quotes.",
            },
            {
              id: "8",
              title: "How do I care for my equipment?",
              content:
                "Keep equipment clean and dry. Wipe down after use, especially dumbbells and barbells. Store in a cool, dry place away from moisture. Regular maintenance ensures longevity and performance.",
            },
          ]}
        />
      </div>

      <div id="cta-section" data-section="cta-section">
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