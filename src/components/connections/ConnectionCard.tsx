import type { MouseEvent } from 'react';
import { Shield, PlugZap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import type { SavedConnection } from '../../contexts/DatabaseContext';
import type { PluginManifest } from '../../types/plugins';
import { useDatabase } from '../../hooks/useDatabase';
import { getConnectionAccent, getConnectionIcon } from '../../utils/driverUI';
import { getCapabilitiesForDriver } from '../../utils/driverCapabilities';
import { connectionSubtitle, getCardClass } from '../../utils/connections';
import { StatusBadge } from './StatusBadge';
import { ActionButtons } from './ActionButtons';

export interface ConnectionCardProps {
  conn: SavedConnection;
  connectingId: string | null;
  allDrivers: PluginManifest[];
  enabledDrivers: PluginManifest[];
  onConnect: () => void;
  onDisconnect: () => void;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onContextMenu: (e: MouseEvent<HTMLDivElement>) => void;
  onMouseDown?: (e: MouseEvent<HTMLDivElement>) => void;
}

export const ConnectionCard = ({
  conn,
  connectingId,
  allDrivers,
  enabledDrivers,
  onConnect,
  onDisconnect,
  onEdit,
  onDuplicate,
  onDelete,
  onContextMenu,
  onMouseDown,
}: ConnectionCardProps) => {
  const { t } = useTranslation();
  const { activeConnectionId, isConnectionOpen } = useDatabase();

  const isOpen = isConnectionOpen(conn.id);
  const isConnecting = connectingId === conn.id;
  const isDriverEnabled = enabledDrivers.some(d => d.id === conn.params.driver);
  const driverManifest = allDrivers.find(d => d.id === conn.params.driver);
  const capabilities = getCapabilitiesForDriver(conn.params.driver, allDrivers);
  const subtitle = connectionSubtitle(conn, capabilities);
  const driverColor = getConnectionAccent(conn, driverManifest);

  return (
    <div
      onDoubleClick={() => isDriverEnabled && !isConnecting && onConnect()}
      onContextMenu={onContextMenu}
      onMouseDown={onMouseDown}
      className={clsx(
        'group relative flex flex-col rounded-lg border transition-colors duration-150 cursor-pointer select-none overflow-hidden',
        !isDriverEnabled && 'opacity-60 cursor-not-allowed',
        isConnecting && 'pointer-events-none',
        getCardClass(conn.id, activeConnectionId, isConnectionOpen),
      )}
    >
      <div className="flex items-start gap-3 px-4 pt-4 pb-3">
        <div
          className="w-10 h-10 rounded-md flex items-center justify-center text-white shrink-0"
          style={{ backgroundColor: driverColor }}
        >
          {getConnectionIcon(conn, driverManifest, 20)}
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <span className="font-semibold text-sm text-primary leading-snug truncate">{conn.name}</span>
            <div className="shrink-0">
              <StatusBadge
                isActive={activeConnectionId === conn.id}
                isOpen={isOpen}
                isConnecting={isConnecting}
              />
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap mb-2">
            <span className="text-[10px] font-medium text-secondary bg-surface-secondary border border-strong/40 px-1.5 py-0.5 rounded capitalize">
              {conn.params.driver}
            </span>
            {conn.params.ssh_enabled && (
              <span className="flex items-center gap-0.5 text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-1.5 py-0.5 rounded">
                <Shield size={8} /> SSH
              </span>
            )}
            {conn.params.k8s_enabled && (
              <span className="flex items-center gap-0.5 text-[10px] font-semibold text-accent bg-accent-primary/10 border border-focus/20 px-1.5 py-0.5 rounded">
                <Shield size={8} /> K8s
              </span>
            )}
            {!isDriverEnabled && (
              <span className="flex items-center gap-1 text-[10px] text-accent-warning bg-accent-warning/10 border border-accent-warning/20 px-1.5 py-0.5 rounded">
                <PlugZap size={8} /> {t('connections.pluginDisabled')}
              </span>
            )}
          </div>
          <p className="text-[11px] text-muted truncate">{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center justify-end gap-0.5 px-3 py-2 border-t border-default/50 mt-auto opacity-55 group-hover:opacity-100 transition-opacity duration-150">
        <ActionButtons
          conn={conn}
          isOpen={isOpen}
          isDriverEnabled={isDriverEnabled}
          onConnect={onConnect}
          onDisconnect={onDisconnect}
          onEdit={onEdit}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
};
