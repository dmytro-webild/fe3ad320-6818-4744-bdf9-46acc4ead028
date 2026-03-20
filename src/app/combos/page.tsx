"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import PricingCardTwo from "@/components/sections/pricing/PricingCardTwo";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import FaqBase from "@/components/sections/faq/FaqBase";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import Link from "next/link";
import { Zap, Award, Dumbbell, HelpCircle } from "lucide-react";

export default function CombosPage() {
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
        { label: "FAQ", href: "/combos" },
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

      <div id="combo-packages" data-section="combo-packages" className="mx-auto px-4 md:px-6">
        <PricingCardTwo
          title="Premium Combo Packages"
          description="Complete home gym setups with exclusive discounts. Everything you need to build your perfect fitness space."
          tag="Combo Savings"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "View All Combos",
              href: "/combos",
            },
          ]}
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
              buttons: [
                {
                  text: "Buy Now",
                  href: "/",
                },
              ],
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
              badgeIcon: Award,
              price: "₹24,999",
              subtitle: "For serious bodybuilders",
              buttons: [
                {
                  text: "Buy Now",
                  href: "/",
                },
              ],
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
              buttons: [
                {
                  text: "Buy Now",
                  href: "/",
                },
              ],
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

      <div id="combo-featured" data-section="combo-featured" className="mx-auto px-4 md:px-6">
        <ProductCardFour
          title="What's Included in Our Combos"
          description="Detailed breakdown of products included in each combo package"
          tag="Premium Components"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="scale-rotate"
          gridVariant="bento-grid"
          products={[
            {
              id: "hex-dumbbells-20kg",
              name: "Rubber Coated Hex Dumbbells 20kg",
              price: "₹1,499",
              variant: "Premium Grade",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/single-premium-20kg-rubber-coated-hex-du-1773990081984-74e6a1f9.png?_wi=3",
              imageAlt: "20kg Hex Dumbbells",
            },
            {
              id: "cast-iron-plates-25kg",
              name: "Cast Iron Plates 25kg",
              price: "₹999 Per Plate",
              variant: "Price Per KG: ₹39.96",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-cast-iron-25kg-weight-plate-disp-1773990082431-da552b04.png?_wi=4",
              imageAlt: "Cast Iron Weight Plates",
            },
            {
              id: "olympic-rod",
              name: "Olympic Rod 7ft",
              price: "₹2,999",
              variant: "20kg Capacity",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-7ft-olympic-barbell-rod-displaye-1773990084883-9c7b0f1d.png?_wi=3",
              imageAlt: "Olympic Barbell Rod",
            },
          ]}
        />
      </div>

      <div id="combo-faq" data-section="combo-faq" className="mx-auto px-4 md:px-6">
        <FaqBase
          title="Combo Package FAQs"
          description="Common questions about our premium combo packages and inclusions"
          tag="Help & Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "1",
              title: "Can I customize my combo package?",
              content: "Absolutely! Each combo is designed as a complete set, but we understand everyone's needs are different. Contact our sales team at support@sekarfitness.com to discuss custom combinations tailored to your specific requirements.",
            },
            {
              id: "2",
              title: "What's the delivery time for combo packages?",
              content: "Combo packages are typically shipped within 3-5 business days. Delivery across India takes 5-10 days depending on your location. All packages are insured and tracked for your peace of mind.",
            },
            {
              id: "3",
              title: "Do combo packages come with installation support?",
              content: "Yes! Our team provides detailed installation guides with every combo package. For commercial setups, we offer on-site installation support. Contact us for details on installation services in your area.",
            },
            {
              id: "4",
              title: "Is there a warranty on combo packages?",
              content: "All items in our combo packages come with a comprehensive 5-year warranty. If any item develops a manufacturing defect, we'll replace it free of charge.",
            },
            {
              id: "5",
              title: "Can I return a combo package?",
              content: "Yes, we offer a 30-day money-back guarantee on all combo packages. If you're not satisfied, simply contact us within 30 days of purchase for a full refund.",
            },
            {
              id: "6",
              title: "What payment options are available for combos?",
              content: "We accept all major payment methods including credit/debit cards, UPI, net banking, and digital wallets. We also offer EMI options for purchases above ₹20,000.",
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