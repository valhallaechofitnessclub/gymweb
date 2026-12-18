'use client';

import React, { useState, useEffect } from 'react';
import ActivityCard from '@/components/ActivityCard';
import Hero from '@/components/Hero';
import { useDictionary } from '@/app/context/DictionaryContext';

// Real photos from the gym for each activity (key = activity id in the dictionary)
const ACTIVITY_IMAGES: Record<string, string> = {
  yoga: '/assets/images/saburtalo/saburtalo10.png',
  presses: '/assets/images/gldani/gldani4.png',
  boxing: '/assets/images/saburtalo/saburtalo13.png',
  mma: '/assets/images/saburtalo/saburtalo3.png',
  cardio: '/assets/images/saburtalo/saburtalo1.png',
  zumba: '/assets/images/saburtalo/saburtalo11.png',
  aerobic: '/assets/images/saburtalo/saburtalo12.png',
  pilates: '/assets/images/saburtalo/saburtalo9.png',
  'ping-pong': '/assets/images/gldani/gldani11.png',
  pool: '/assets/images/gldani/gldani3.png',
};

export default function Activities() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { dict, lang } = useDictionary();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 864);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const dictData = dict.activitiesPage;

  const activities = Object.entries(dictData.activities).map(([key, activity], i) => ({
    id: i + 1,
    ...activity,
    image: ACTIVITY_IMAGES[key],
  }));

  const styles = {
    container: {
      minHeight: '100vh',
      padding: isMobile ? '5rem 1rem 3rem' : '6rem 2rem 4rem',
      backgroundColor: 'black',
    },
    grid: {
      maxWidth: '1400px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: isMobile
        ? '1fr'
        : 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: isMobile ? '1rem' : '2rem',
    },
  } as const;

  return (
    <div style={styles.container}>

      <Hero
        title={dictData.header.title}
        subtitle={dictData.header.subtitle}
        isVisible={isVisible}
      />

      <div style={styles.grid}>
        {activities.map((activity, idx) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            index={idx}
            isVisible={isVisible}
            lang={lang === 'ge' ? 'ka' : 'en'}
          />
        ))}
      </div>
    </div>
  );
}
