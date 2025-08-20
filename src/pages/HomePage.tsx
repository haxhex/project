import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HeroSection } from '../components/home/HeroSection';
import { StatsSection } from '../components/home/StatsSection';
import { ProductsPreview } from '../components/home/ProductsPreview';
import { CertificationsSection } from '../components/home/CertificationsSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { NewsSection } from '../components/home/NewsSection';
import { CTASection } from '../components/home/CTASection';
import { SeasonalAvailability } from '../components/home/SeasonalAvailability';
import { ClientsSection } from '../components/home/ClientsSection';

export const HomePage: React.FC = () => {
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: true
          }));
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('[data-section]');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      <motion.div
        id="stats"
        data-section
        variants={sectionVariants}
        initial="hidden"
        animate={isVisible.stats ? "visible" : "hidden"}
      >
        <StatsSection />
      </motion.div>

      <motion.div
        id="products"
        data-section
        variants={sectionVariants}
        initial="hidden"
        animate={isVisible.products ? "visible" : "hidden"}
      >
        <ProductsPreview />
      </motion.div>

      <motion.div
        id="seasonal"
        data-section
        variants={sectionVariants}
        initial="hidden"
        animate={isVisible.seasonal ? "visible" : "hidden"}
      >
        <SeasonalAvailability />
      </motion.div>

      <motion.div
        id="certifications"
        data-section
        variants={sectionVariants}
        initial="hidden"
        animate={isVisible.certifications ? "visible" : "hidden"}
      >
        <CertificationsSection />
      </motion.div>

      <motion.div
        id="clients"
        data-section
        variants={sectionVariants}
        initial="hidden"
        animate={isVisible.clients ? "visible" : "hidden"}
      >
        <ClientsSection />
      </motion.div>

      <motion.div
        id="testimonials"
        data-section
        variants={sectionVariants}
        initial="hidden"
        animate={isVisible.testimonials ? "visible" : "hidden"}
      >
        <TestimonialsSection />
      </motion.div>

      <motion.div
        id="news"
        data-section
        variants={sectionVariants}
        initial="hidden"
        animate={isVisible.news ? "visible" : "hidden"}
      >
        <NewsSection />
      </motion.div>

      <motion.div
        id="cta"
        data-section
        variants={sectionVariants}
        initial="hidden"
        animate={isVisible.cta ? "visible" : "hidden"}
      >
        <CTASection />
      </motion.div>
    </div>
  );
};