import * as React from 'react';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, fallback, ...props }, ref) => (
    <div
      ref={ref}
      className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full shadow-sm ${className || ''}`}
      {...props}
    >
      {src ? (
        <img src={src} alt={alt} className="aspect-square h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-indigo-500/10">
          {fallback}
        </div>
      )}
    </div>
  )
);
Avatar.displayName = 'Avatar';

const AvatarImage = ({ src, alt, className }: { src: string; alt?: string; className?: string }) => (
  <img src={src} alt={alt} className={`aspect-square h-full w-full object-cover ${className || ''}`} />
);

const AvatarFallback = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-indigo-500/10 ${className || ''}`}>
    {children}
  </div>
);

export { Avatar, AvatarImage, AvatarFallback };