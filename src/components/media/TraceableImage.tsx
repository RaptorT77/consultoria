import React from 'react';
import { cn } from '../../utils/cn';
import { getAssetUrl } from '../../utils/assetUrl';

export interface TraceableImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  traceId?: string;
  sourcePage?: string;
  showTraceBadge?: boolean;
}

export const TraceableImage: React.FC<TraceableImageProps> = ({
  src,
  alt,
  traceId,
  sourcePage,
  showTraceBadge = false,
  className,
  ...props
}) => {
  const resolvedSrc = getAssetUrl(src);

  return (
    <div className="relative group overflow-hidden rounded-md inline-block w-full">
      <img
        src={resolvedSrc}
        alt={alt}
        className={cn('w-full h-auto object-cover transition-transform duration-500', className)}
        loading="lazy"
        {...props}
      />
      {traceId && (
        <div
          className={cn(
            'absolute bottom-2 right-2 bg-brand-navy/85 text-white/90 text-[10px] font-mono px-2 py-0.5 rounded shadow backdrop-blur-xs transition-opacity duration-200 pointer-events-none',
            showTraceBadge ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          )}
          title={`Activo autorizado: ${traceId}${sourcePage ? ` (Fuente: ${sourcePage})` : ''}`}
        >
          {traceId}
        </div>
      )}
    </div>
  );
};
