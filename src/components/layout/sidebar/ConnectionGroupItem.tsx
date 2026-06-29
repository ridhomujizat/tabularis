import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Columns2, Rows2, Unlink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useConnectionLayoutContext } from '../../../hooks/useConnectionLayoutContext';
import { ContextMenu } from '../../ui/ContextMenu';
import type { ConnectionStatus } from '../../../hooks/useConnectionManager';

interface Props {
  connections: ConnectionStatus[];
  mode: 'vertical' | 'horizontal';
}

export const ConnectionGroupItem = ({ connections, mode }: Props) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { deactivateSplit, showSplitView } = useConnectionLayoutContext();
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const menuItems = [
    {
      label: t('sidebar.separateConnections'),
      icon: Unlink,
      action: deactivateSplit,
    },
  ];

  return (
    <>
      <div className="relative group w-full flex justify-center mb-1">
        <button
          onClick={() => { showSplitView(); navigate('/editor'); }}
          onContextMenu={handleContextMenu}
          className="flex items-center justify-center w-12 h-12 rounded-lg transition-colors relative bg-surface-secondary text-secondary hover:text-primary ring-1 ring-default"
          title={connections.map(c => c.name).join(' / ')}
        >
          {mode === 'vertical' ? <Columns2 size={20} /> : <Rows2 size={20} />}
        </button>

        {/* Tooltip */}
        <div className="absolute left-14 top-1/2 -translate-y-1/2 bg-surface-secondary text-primary text-xs px-2 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30 pointer-events-none shadow-lg border border-default">
          <div className="font-medium">{t('sidebar.splitGroup')}</div>
          {connections.map(c => (
            <div key={c.id} className="text-muted text-[10px]">
              {c.name}
            </div>
          ))}
        </div>
      </div>

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={menuItems}
          onClose={() => setContextMenu(null)}
        />
      )}
    </>
  );
};
