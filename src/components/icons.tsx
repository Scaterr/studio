import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 12a4.5 4.5 0 0 0-4.5 4.5c0 1.38.62 2.62 1.59 3.41" />
      <path d="M12 12a4.5 4.5 0 0 1 4.5 4.5c0 1.38-.62 2.62-1.59 3.41" />
      <path d="m14.5 12.5-4.06 4.06" />
      <path d="M12 7.5v12" />
    </svg>
  );
}
