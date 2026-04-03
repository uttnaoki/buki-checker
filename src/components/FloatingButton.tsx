import type { LucideIcon } from 'lucide-react';

interface FloatingButtonProps {
  icon: LucideIcon;
  onClick: () => void;
  disabled?: boolean;
  label: string;
}

export const FloatingButton = ({
  icon: Icon,
  onClick,
  disabled = false,
  label,
}: FloatingButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="pointer-events-auto w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-300 shadow-md transition-colors disabled:opacity-30"
      aria-label={label}
    >
      <Icon className="w-5 h-5 text-gray-700" />
    </button>
  );
};
