import logoUrl from '../assets/images/logo.png';

interface BrandLogoProps {
  className?: string;
}

/**
 * The source file is a wide wordmark centered on a white canvas.
 * This frame crops to the mark so it stays readable in the nav and footer.
 */
export function BrandLogo({ className = 'h-11 w-[168px]' }: BrandLogoProps) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-md ${className}`}
    >
      <img
        src={logoUrl}
        alt="Mukabe Photography"
        className="absolute left-1/2 top-[60%] w-[118%] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </span>
  );
}
