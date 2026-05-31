import { useState, useEffect } from 'react';

/**
 * Hook to detect if the window has been scrolled beyond a threshold.
 * @param {number} threshold - The scroll distance in pixels.
 * @returns {boolean} - True if scrolled beyond threshold.
 */
export const useScroll = (threshold = 50) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= threshold);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isScrolled;
};

/**
 * Hook to track which section is currently in view.
 * @param {string[]} sectionIds - Array of IDs of sections to watch.
 * @param {string} offset - Offset for the observer.
 * @returns {string} - The ID of the active section.
 */
export const useScrollSpy = (sectionIds, offset = '-58px') => {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: `0px 0px ${offset} 0px`, threshold: 0.5 }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sectionIds, offset]);

  return activeId;
};
