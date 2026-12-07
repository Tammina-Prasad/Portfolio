import { useId } from "react";

export const TryHackMeIcon = ({ size = 20, className }: { size?: number; className?: string }) => {
  const inkId = useId();
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 20 20" aria-hidden="true">
      <defs>
        <filter id={inkId} colorInterpolationFilters="sRGB">
          {/* Turn the light background into transparency and inherit the link color. */}
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 -1 0 0 1" result="ink" />
          <feFlood floodColor="currentColor" />
          <feComposite in2="ink" operator="in" />
        </filter>
      </defs>
      <image href="/tryhackme-logo.png" width={20} height={20} filter={`url(#${inkId})`} />
    </svg>
  );
};
