"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Award, CheckCircle, Heart, Leaf, Shield, ThumbsUp, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="medium"
        background="circleGradient"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="G&S Lawncare"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Premium Lawncare for Your Home"
      description="We specialize in keeping your yard looking pristine, healthy, and vibrant throughout the seasons. Experience the G&S difference."
      testimonials={[
        {
          name: "Alice Miller",
          handle: "@alicem",
          testimonial: "Best lawncare service I've ever had. Truly professional.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-fresh-grass-with-leaves_1137-209.jpg?_wi=1",
          imageAlt: "professional lawn mower maintenance",
        },
        {
          name: "Bob Smith",
          handle: "@bobsmith",
          testimonial: "Reliable and precise. My lawn has never looked better.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-u-outdoors-portrait-beautiful-joyful-hispanic-man-blue-shirt-smiling-with-teeth-holding-pot-with-microgreens-working-garden_176420-19929.jpg?_wi=1",
          imageAlt: "professional lawn mower maintenance",
        },
        {
          name: "Carol White",
          handle: "@cwhite",
          testimonial: "G&S transformed our yard. Highly recommend their services.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-woman-enjoying-music_23-2148602721.jpg?_wi=1",
          imageAlt: "professional lawn mower maintenance",
        },
        {
          name: "David Brown",
          handle: "@dbrown",
          testimonial: "Consistent quality every single week. Fantastic.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/suburban-housing-garden_53876-30332.jpg?_wi=1",
          imageAlt: "professional lawn mower maintenance",
        },
        {
          name: "Eve Davis",
          handle: "@edavis",
          testimonial: "Professional, punctual, and highly skilled team.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-man-pointing-camera_1262-3266.jpg?_wi=1",
          imageAlt: "professional lawn mower maintenance",
        },
      ]}
      buttons={[
        {
          text: "Get a Quote",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-fresh-grass-with-leaves_1137-209.jpg?_wi=2"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/detail-group-green-leaves_23-2148211865.jpg",
          alt: "Detail of group of green leaves",
        },
        {
          src: "http://img.b2bpic.net/free-photo/group-tropical-green-leaves_23-2148211856.jpg",
          alt: "Group of tropical green leaves",
        },
        {
          src: "http://img.b2bpic.net/free-photo/grass-roots-old-tree-background-meadow-rays-yellow-sunset-spring-northern-forest-green-natural-background-banner-postcard-closeup-selective-focus_166373-2530.jpg",
          alt: "Grass on the roots of an old tree",
        },
        {
          src: "http://img.b2bpic.net/free-photo/green-grass_1417-1672.jpg",
          alt: "green grass",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-green-wheat-fields-ukraine-green-wheat-sprouts-field-close-up-concept-ecology-protection-explore-world-s-beauty_169016-15541.jpg",
          alt: "Beautiful green wheat fields",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "Reliable Service",
          icon: Shield,
        },
        {
          type: "text-icon",
          text: "Eco-Friendly",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Expert Team",
          icon: Users,
        },
        {
          type: "text-icon",
          text: "High Performance",
          icon: Zap,
        },
        {
          type: "text-icon",
          text: "Customer Focus",
          icon: Heart,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="The G&S Advantage"
      metrics={[
        {
          icon: Leaf,
          label: "Lawns Maintained",
          value: "500+",
        },
        {
          icon: Award,
          label: "Years Experience",
          value: "10+",
        },
        {
          icon: ThumbsUp,
          label: "Happy Clients",
          value: "98%",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Precision Mowing",
          description: "Crisp lines and perfect grass height maintained regularly.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/chain-saw-log_1398-170.jpg",
          },
          items: [
            {
              icon: CheckCircle,
              text: "Edging included",
            },
            {
              icon: CheckCircle,
              text: "Clippings removed",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-fresh-grass-with-leaves_1137-209.jpg?_wi=3",
          imageAlt: "lawn mowing service professional equipment",
        },
        {
          title: "Shrub & Hedge Care",
          description: "Detailed trimming for beautiful curb appeal all year round.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/professional-male-landscaper-trimming-thuja-tree-with-hedge-trimmer-summer-side-view-male_7502-10143.jpg",
          },
          items: [
            {
              icon: CheckCircle,
              text: "Shape definition",
            },
            {
              icon: CheckCircle,
              text: "Cleanup included",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/close-u-outdoors-portrait-beautiful-joyful-hispanic-man-blue-shirt-smiling-with-teeth-holding-pot-with-microgreens-working-garden_176420-19929.jpg?_wi=2",
          imageAlt: "lawn mowing service professional equipment",
        },
        {
          title: "Lawn Health Care",
          description: "Aeration and fertilization for strong, sustainable root growth.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-working-garden-growing-plants-pots-cutting-branches-with-pruner-gardening-job-concept_74855-12893.jpg",
          },
          items: [
            {
              icon: CheckCircle,
              text: "Soil testing",
            },
            {
              icon: CheckCircle,
              text: "Organic products",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-woman-enjoying-music_23-2148602721.jpg?_wi=2",
          imageAlt: "lawn mowing service professional equipment",
        },
      ]}
      title="Our Professional Services"
      description="Comprehensive maintenance plans tailored to the specific needs of your outdoor space."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          price: "$150/mo",
          name: "Standard Care",
          features: [
            "Weekly Mowing",
            "Edging",
            "Cleanup",
          ],
          buttons: [
            {
              text: "Start Now",
              href: "#contact",
            },
          ],
        },
        {
          id: "pro",
          price: "$250/mo",
          name: "Premium Care",
          features: [
            "Everything Basic",
            "Shrub Trimming",
            "Fertilization",
          ],
          buttons: [
            {
              text: "Start Now",
              href: "#contact",
            },
          ],
        },
        {
          id: "elite",
          price: "$400/mo",
          name: "Total Estate",
          features: [
            "Everything Pro",
            "Lawn Aeration",
            "Seasonal Cleanup",
          ],
          buttons: [
            {
              text: "Start Now",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Tailored Maintenance Plans"
      description="Choose the right service level for your lawn's specific requirements."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-u-outdoors-portrait-beautiful-joyful-hispanic-man-blue-shirt-smiling-with-teeth-holding-pot-with-microgreens-working-garden_176420-19929.jpg?_wi=3",
        },
        {
          id: "2",
          name: "Mark L.",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-woman-enjoying-music_23-2148602721.jpg?_wi=3",
        },
        {
          id: "3",
          name: "Elena R.",
          imageSrc: "http://img.b2bpic.net/free-photo/suburban-housing-garden_53876-30332.jpg?_wi=2",
        },
        {
          id: "4",
          name: "David W.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-man-pointing-camera_1262-3266.jpg?_wi=2",
        },
        {
          id: "5",
          name: "Linda P.",
          imageSrc: "http://img.b2bpic.net/free-photo/father-son-together-outdoors_23-2148098350.jpg",
        },
      ]}
      cardTitle="Client Voices"
      cardTag="Reviews"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "Do you offer organic treatments?",
          content: "Yes, we prioritize sustainable organic options for all our fertilization services.",
        },
        {
          id: "2",
          title: "What is your service area?",
          content: "We cover the entire metropolitan area and surrounding suburban counties.",
        },
        {
          id: "3",
          title: "How do I schedule a service?",
          content: "Simply contact us through our website form, and we'll reach out to schedule an assessment.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Get answers about our scheduling, service area, and maintenance standards."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-animated",
      }}
      text="Ready to get the lawn of your dreams? Reach out today for a consultation."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@gslawncare.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/aerial-view-luxury-golf-resort-fairway-thailand_1308-189281.jpg"
      logoText="G&S Lawncare"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
