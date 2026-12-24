import type { ReactNode } from 'react';
import { SCREENS, type ScreenId } from '../screens';
import './PhoneFrame.css';

/** Bezel around one or more PhoneScreens. Size it with the --phone-w CSS variable. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return <div className="phone-frame">{children}</div>;
}

interface PhoneScreenProps {
  screen: ScreenId;
  sizes: string;
  alt: string;
  /** Set for the screen visible on first load. Others load lazily. */
  priority?: boolean;
  className?: string;
  hidden?: boolean;
}

/** A Calera screen export. The Dynamic Island is already part of the image. */
export function PhoneScreen({
  screen,
  sizes,
  alt,
  priority = false,
  className = '',
  hidden = false,
}: PhoneScreenProps) {
  const { small, large } = SCREENS[screen];

  return (
    <img
      className={`phone-frame__screen ${className}`}
      // Before src, so the browser does not start a request it has to drop.
      loading={priority ? 'eager' : 'lazy'}
      sizes={sizes}
      srcSet={`${small} 428w, ${large} 856w`}
      src={large}
      width={856}
      height={1852}
      alt={alt}
      aria-hidden={hidden || undefined}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  );
}
