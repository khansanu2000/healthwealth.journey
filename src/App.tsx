/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { BuildYourThali } from './components/BuildYourThali';
import { FaqSection } from './components/FaqSection';
import { FoodIdeasSection } from './components/FoodIdeasSection';
import { Footer } from './components/Footer';
import { HabitsSection } from './components/HabitsSection';
import { Header } from './components/Header';
import { HealthToolsSection } from './components/HealthToolsSection';
import { HeroSection } from './components/HeroSection';
import { IndianCalorieCalculator } from './components/IndianCalorieCalculator';
import { NutritionTipsSection } from './components/NutritionTipsSection';
import { PatternDivider } from './components/PatternDivider';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { GOAL_OPTIONS } from './data/content';

function mapServiceToGoal(serviceTitle: string): string {
  const mapping: Record<string, string> = {
    'Personalised Nutrition Coaching': 'Personalised Nutrition Coaching',
    'Fat Loss': 'Fat Loss',
    'Muscle Gain': 'Muscle Gain',
    'Healthy Lifestyle': 'Healthy Lifestyle & Everyday Eating',
    'Customised Diet Plans': 'Customised Diet Plan',
  };
  return mapping[serviceTitle] ?? GOAL_OPTIONS[0];
}

export default function App() {
  const [selectedGoal, setSelectedGoal] = useState<string>(GOAL_OPTIONS[0]);

  const handleSelectGoalFromService = (serviceTitle: string) => {
    setSelectedGoal(mapServiceToGoal(serviceTitle));
    const bookingElement = document.getElementById('book');
    if (bookingElement) {
      bookingElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF8F2] text-[#304039]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#1B4D3E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FBF8F2]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <PatternDivider tone="surface" />
        <AboutSection />
        <ServicesSection onSelectGoal={handleSelectGoalFromService} />
        <ProcessSection />
        <BuildYourThali />
        <FoodIdeasSection />
        <HabitsSection />
        <PatternDivider tone="cream" />
        <HealthToolsSection />
        <IndianCalorieCalculator />
        <NutritionTipsSection />
        <PatternDivider tone="cream" />
        <FaqSection />
        <BookingSection
          selectedGoal={selectedGoal}
          onGoalChange={setSelectedGoal}
        />
      </main>

      <Footer />
    </div>
  );
}
