import { useState } from "react";
import { Globe } from "lucide-react";

interface SitePreviewProps {
  domain: string;
}

// Try multiple screenshot services in order; fall back to icon if all fail.
function getSources(domain: string): string[] {
  const url = `https://${domain}`;
  return [
    // Microlink — generous free tier, reliable, returns image directly
    `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`,
    // WordPress mShots — free, no key required
    `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=480&h=300`,
    // thum.io — last resort
    `https://image.thum.io/get/width/480/crop/600/${url}`,
  ];
}

export default function SitePreview({ domain }: SitePreviewProps) {
  const sources = getSources(domain);
  const [idx, setIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  return (
    <a
      href={`https://${domain}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center overflow-hidden rounded-md border bg-muted transition-opacity hover:opacity-80"
      style={{ width: 120, height: 75 }}
      title={`Open ${domain}`}
    >
      {failed ? (
        <Globe className="h-5 w-5 text-muted-foreground" />
      ) : (
        <img
          key={sources[idx]}
          src={sources[idx]}
          alt={`Preview of ${domain}`}
          loading="lazy"
          className="h-full w-full object-cover object-top"
          onError={() => {
            if (idx < sources.length - 1) {
              setIdx(idx + 1);
            } else {
              setFailed(true);
            }
          }}
        />
      )}
    </a>
  );
}