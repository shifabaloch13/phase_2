import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DropdownMenuProps {
  children: React.ReactNode;
  align?: 'start' | 'center' | 'end';
}

interface DropdownMenuTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

interface DropdownMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: 'start' | 'center' | 'end';
}

interface DropdownMenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  inset?: boolean;
}

interface DropdownMenuLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  inset?: boolean;
}

interface DropdownMenuSeparatorProps extends React.HTMLAttributes<HTMLHRElement> {}

const DropdownMenuContext = React.createContext<{ open: boolean; setOpen: (open: boolean) => void }>({
  open: false,
  setOpen: () => {},
});

const DropdownMenu = ({ children, ...props }: DropdownMenuProps) => {
  const [open, setOpen] = React.useState(false);

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen }}>
      <div className="relative inline-block text-left">
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child as React.ReactElement<any>, { ...props });
          }
          return child;
        })}
      </div>
    </DropdownMenuContext.Provider>
  );
};

const DropdownMenuTrigger = ({ children, className, ...props }: DropdownMenuTriggerProps) => {
  const { open, setOpen } = React.useContext(DropdownMenuContext);

  return (
    <button
      type="button"
      className={`inline-flex w-full justify-center rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary ${className || ''}`}
      onClick={() => setOpen(!open)}
      {...props}
    >
      {children}
    </button>
  );
};

const DropdownMenuContent = ({ children, align = 'end', className, ...props }: DropdownMenuContentProps) => {
  const { open } = React.useContext(DropdownMenuContext);

  const alignmentClasses = {
    start: 'left-0',
    center: 'left-1/2 transform -translate-x-1/2',
    end: 'right-0',
  };

  const { onDrag, onDragStart, onDragEnd, onDragOver, onDragEnter, onDragLeave, onDrop, ...filteredProps } = props as any;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.15 }}
          className={`absolute z-50 mt-2 w-56 origin-top-right rounded-xl bg-popover shadow-lg ring-1 ring-border ${alignmentClasses[align]} ${className || ''}`}
          {...filteredProps}
        >
          <div className="p-1">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const DropdownMenuItem = ({ children, inset, className, ...props }: DropdownMenuItemProps) => (
  <div
    className={`relative flex cursor-default select-none items-center rounded-lg px-3 py-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground ${inset ? 'pl-8' : ''} ${className || ''}`}
    {...props}
  >
    {children}
  </div>
);

const DropdownMenuLabel = ({ children, inset, className, ...props }: DropdownMenuLabelProps) => (
  <div
    className={`px-3 py-2 text-sm font-semibold ${inset ? 'pl-8' : ''} ${className || ''}`}
    {...props}
  >
    {children}
  </div>
);

const DropdownMenuSeparator = ({ className, ...props }: DropdownMenuSeparatorProps) => (
  <hr className={`-mx-1 my-1 h-px bg-border ${className || ''}`} {...props} />
);

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
};