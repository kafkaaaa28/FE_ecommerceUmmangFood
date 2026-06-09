import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getStockMovementColor, getStockMovementIcon, getStockMovementQtyColor } from './helpers';
import { getStockMovementActorLabel, getStockMovementQtyLabel, getStockMovementTypeLabel } from '../../lib/stock-movement.helpers';
import { formatDateID } from '@/lib/utils/format';
import { ChevronDown, ChevronUp, Clock, FileText, Hash, User } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
type Props = {
  data: {
    movement: any;
    displayInfo: any;
  }[];
  expandedMobileId: string | null;
  toggleMobileExpand: (id: string) => void;
};
export const MobileCardStockMovemnt = ({ data, expandedMobileId, toggleMobileExpand }: Props) => {
  return (
    <div className="space-y-3 md:hidden">
      {data.map(({ movement, displayInfo }) => {
        const isExpanded = expandedMobileId === movement.id;

        return (
          <div key={movement.id} className="rounded-lg border shadow-sm">
            <Card className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-semibold">{displayInfo.productName}</h3>
                      {displayInfo.variantName && displayInfo.variantName !== displayInfo.productName && (
                        <Badge variant="outline" className="text-xs">
                          {displayInfo.variantName}
                        </Badge>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                      <code className="text-xs">SKU: {displayInfo.sku || '-'}</code>
                      <span>&bull;</span>
                      <span>ID: {movement.id.slice(-8)}</span>
                    </div>
                  </div>

                  <Badge variant="outline" className={`gap-1.5 font-medium ${getStockMovementColor(movement.type)}`}>
                    {getStockMovementIcon(movement)}
                    {getStockMovementTypeLabel(movement.type)}
                  </Badge>
                </div>

                <div className="mt-3 flex items-center justify-between border-y py-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-sm">{movement.createdAt ? formatDateID(movement.createdAt, { withTime: true }) : '-'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className={`text-lg font-bold ${getStockMovementQtyColor(movement.type)}`}>{getStockMovementQtyLabel(movement)}</span>
                    <span className="text-xs text-muted-foreground">unit</span>
                  </div>
                </div>

                <div className="mt-3">
                  <Button variant="ghost" size="sm" className="h-8 w-full justify-between px-2" onClick={() => toggleMobileExpand(movement.id)}>
                    <span className="text-xs font-medium">Detail Lainnya</span>
                    {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </Button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                        <div className="mt-3 space-y-3 rounded-lg bg-muted/30 p-3">
                          <div className="flex items-start gap-3">
                            <User className="mt-0.5 h-3.5 w-3.5 text-muted-foreground" />
                            <div>
                              <div className="text-sm font-medium">{getStockMovementActorLabel(movement)}</div>
                              {movement.actor?.email && <div className="text-xs text-muted-foreground">{movement.actor.email}</div>}
                            </div>
                          </div>

                          {movement.note && (
                            <div className="flex items-start gap-3">
                              <FileText className="mt-0.5 h-3.5 w-3.5 text-muted-foreground" />
                              <div className="flex-1">
                                <div className="text-xs font-medium text-muted-foreground">Catatan</div>
                                <p className="text-sm">{movement.note}</p>
                              </div>
                            </div>
                          )}

                          <div className="flex items-start gap-3">
                            <Hash className="mt-0.5 h-3.5 w-3.5 text-muted-foreground" />
                            <div>
                              <div className="text-xs font-medium text-muted-foreground">Referensi</div>
                              <code className="text-xs">
                                {movement.refType || '-'}
                                {movement.refId && ` (${movement.refId})`}
                              </code>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
};
