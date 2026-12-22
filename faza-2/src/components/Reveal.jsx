import { useEffect, useRef, useState } from 'react';

// NOVA komponenta: animacija pri skrolu.
export const Reveal = ({ children, delay = 0 }) => {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  let className = 'reveal';

  useEffect(() => {

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // animacija ide samo jednom
        }
      },
      { rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(elementRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  if (isVisible) {
    className = 'reveal reveal-visible';
  }

  return (
    <div ref={elementRef} className={className} style={{ transitionDelay: delay + 'ms' }}>
      {children}
    </div>
  );
};