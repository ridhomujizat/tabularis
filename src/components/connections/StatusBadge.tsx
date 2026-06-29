import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';

export interface StatusBadgeProps {
  isActive: boolean;
  isOpen: boolean;
  isConnecting: boolean;
}

export const StatusBadge = ({ isActive, isOpen, isConnecting }: StatusBadgeProps) => {
  const { t } = useTranslation();
  if (isConnecting) return <Loader2 size={13} className="animate-spin text-accent" />;
  if (isActive) return (
    <span className="flex items-center gap-1 text-[10px] font-semibold text-accent-success bg-accent-success/10 border border-accent-success/25 px-1.5 py-0.5 rounded whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full bg-accent-success" />
      {t('connections.active')}
    </span>
  );
  if (isOpen) return (
    <span className="flex items-center gap-1 text-[10px] font-medium text-accent-success bg-accent-success/10 border border-accent-success/20 px-1.5 py-0.5 rounded whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full bg-accent-success/70" />
      {t('connections.open')}
    </span>
  );
  return null;
};
