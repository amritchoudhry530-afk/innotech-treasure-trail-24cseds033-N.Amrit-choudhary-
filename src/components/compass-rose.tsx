import type { SVGProps } from "react";

export function CompassRose(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" {...props}>
      <circle cx="100" cy="100" r="78" stroke="currentColor" strokeOpacity=".42" />
      <circle cx="100" cy="100" r="70" stroke="currentColor" strokeOpacity=".18" />
      <path
        d="M100 15v20m0 130v20M15 100h20m130 0h20M40 40l14 14m92 92 14 14m0-120-14 14m-92 92-14 14"
        stroke="currentColor"
        strokeOpacity=".66"
      />
      <path
        d="m100 36 11 52 53 12-53 12-11 52-11-52-53-12 53-12 11-52Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path d="m100 49 8 43-8 8-8-8 8-43Z" fill="currentColor" />
      <path d="m100 151-8-43 8-8 8 8-8 43Z" fill="currentColor" fillOpacity=".38" />
      <path d="m49 100 43-8 8 8-8 8-43-8Z" fill="currentColor" fillOpacity=".38" />
      <path d="m151 100-43 8-8-8 8-8 43 8Z" fill="currentColor" />
      <circle cx="100" cy="100" r="4" fill="currentColor" />
      <text x="100" y="10" textAnchor="middle" className="compass-letter">N</text>
      <text x="190" y="104" textAnchor="middle" className="compass-letter">E</text>
      <text x="100" y="198" textAnchor="middle" className="compass-letter">S</text>
      <text x="10" y="104" textAnchor="middle" className="compass-letter">W</text>
    </svg>
  );
}