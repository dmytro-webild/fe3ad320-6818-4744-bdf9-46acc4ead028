"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Award, History } from "lucide-react";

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

export default function ShopPage() {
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

      <div id="shop-hero" data-section="shop-hero">
        <MetricSplitMediaAbout
          title="Our Complete Product Range"
          description="Explore our curated selection of premium gym equipment. From dumbbells and weight plates to professional benches and accessories, we have everything you need to build your perfect home or commercial gym setup."
          tag="Complete Shop"
          tagIcon={Award}
          tagAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-gym-equipment-display-featu-1773990081224-2d54c960.png?_wi=2"
          imageAlt="Premium Gym Equipment Collection"
          mediaAnimation="blur-reveal"
          metricsAnimation="slide-up"
          useInvertedBackground={false}
          metrics={[
            { value: "50+", title: "Product SKUs" },
            { value: "99%", title: "Customer Satisfaction" },
            { value: "24/7", title: "Support Available" },
          ]}
        />
      </div>

      <div id="all-products" data-section="all-products">
        <ProductCardFour
          title="Shop All Products"
          description="Browse our complete catalog of premium fitness equipment"
          tag="Full Inventory"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="bento-grid"
          products={[
            {
              id: "dumbbells-5kg",
              name: "Rubber Coated Hex Dumbbells 5kg",
              price: "₹499",
              variant: "Premium Grade",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/set-of-colorful-rubber-coated-hexagonal--1773990081737-286f8db1.png?_wi=2",
              imageAlt: "5kg Hex Dumbbells",
            },
            {
              id: "dumbbells-10kg",
              name: "Rubber Coated Hex Dumbbells 10kg",
              price: "₹899",
              variant: "Premium Grade",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/set-of-colorful-rubber-coated-hexagonal--1773990081737-286f8db1.png?_wi=3",
              imageAlt: "10kg Hex Dumbbells",
            },
            {
              id: "dumbbells-20kg",
              name: "Rubber Coated Hex Dumbbells 20kg",
              price: "₹1,499",
              variant: "Premium Grade",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/single-premium-20kg-rubber-coated-hex-du-1773990081984-74e6a1f9.png?_wi=2",
              imageAlt: "20kg Hex Dumbbells",
            },
            {
              id: "plate-1kg",
              name: "Cast Iron Weight Plate 1kg",
              price: "₹399",
              variant: "Per Plate",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/stack-of-cast-iron-weight-plates-in-vari-1773990082669-27b8ea16.png?_wi=2",
              imageAlt: "1kg Weight Plate",
            },
            {
              id: "plate-5kg",
              name: "Cast Iron Weight Plate 5kg",
              price: "₹599",
              variant: "Per Plate",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-cast-iron-25kg-weight-plate-disp-1773990082431-da552b04.png?_wi=2",
              imageAlt: "5kg Weight Plate",
            },
            {
              id: "plate-25kg",
              name: "Cast Iron Weight Plate 25kg",
              price: "₹999",
              variant: "Per Plate",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-cast-iron-25kg-weight-plate-disp-1773990082431-da552b04.png?_wi=3",
              imageAlt: "25kg Weight Plate",
            },
            {
              id: "barbell-6ft",
              name: "Olympic Rod 6ft",
              price: "₹1,999",
              variant: "20kg Capacity",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/olympic-barbells-and-rods-in-6ft-and-7ft-1773990083690-260612b1.png?_wi=2",
              imageAlt: "6ft Olympic Rod",
            },
            {
              id: "barbell-7ft",
              name: "Olympic Rod 7ft",
              price: "₹2,999",
              variant: "20kg Capacity",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-7ft-olympic-barbell-rod-displaye-1773990084883-9c7b0f1d.png?_wi=2",
              imageAlt: "7ft Olympic Rod",
            },
            {
              id: "kettlebell-8kg",
              name: "Cast Iron Kettlebell 8kg",
              price: "₹799",
              variant: "Professional Quality",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/collection-of-cast-iron-kettlebells-in-v-1773990081964-97ab9aec.png?_wi=2",
              imageAlt: "8kg Kettlebell",
            },
            {
              id: "kettlebell-16kg",
              name: "Cast Iron Kettlebell 16kg",
              price: "₹1,299",
              variant: "Professional Quality",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/single-premium-16kg-cast-iron-kettlebell-1773990081880-d9e25b03.png?_wi=2",
              imageAlt: "16kg Kettlebell",
            },
            {
              id: "kettlebell-32kg",
              name: "Cast Iron Kettlebell 32kg",
              price: "₹2,499",
              variant: "Professional Quality",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/collection-of-cast-iron-kettlebells-in-v-1773990081964-97ab9aec.png?_wi=3",
              imageAlt: "32kg Kettlebell",
            },
            {
              id: "flat-bench",
              name: "Heavy Duty Flat Bench",
              price: "₹3,999",
              variant: "Max Load: 300kg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-heavy-duty-flat-weight-bench-in--1773990081800-923fa885.png?_wi=2",
              imageAlt: "Flat Bench",
            },
            {
              id: "fid-bench",
              name: "FID Weight Bench",
              price: "₹5,999",
              variant: "Incline / Decline / Flat",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/premium-fid-flat-incline-decline-adjusta-1773990082477-2855fdb5.png?_wi=2",
              imageAlt: "FID Bench",
            },
          ]}
        />
      </div>

      <div id="shop-cta" data-section="shop-cta">
        <ContactCenter
          tag="Need Help?"
          title="Can't Find What You're Looking For?"
          description="Contact our sales team for custom gym setups, bulk orders, or commercial inquiries. We're here to help you build your perfect fitness space."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Get Custom Quote"
          termsText="By clicking Get Quote you're confirming that you agree with our Terms and Conditions."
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