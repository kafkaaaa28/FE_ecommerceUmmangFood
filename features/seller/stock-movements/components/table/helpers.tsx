import { TrendingUp, TrendingDown, Minus, Box } from 'lucide-react';
import { StockMovementResponse } from '../../types/stock-movements.types';

export function getStockMovementIcon(movement: StockMovementResponse) {
  switch (movement.type) {
    case 'STOCK_IN':
    case 'RESERVE':
      return <TrendingUp className="h-3.5 w-3.5" />;

    case 'STOCK_OUT':
    case 'RELEASE':
    case 'DEDUCT':
      return <TrendingDown className="h-3.5 w-3.5" />;

    case 'ADJUSTMENT':
      if (movement.qty > 0) {
        return <TrendingUp className="h-3.5 w-3.5" />;
      }

      if (movement.qty < 0) {
        return <TrendingDown className="h-3.5 w-3.5" />;
      }

      return <Minus className="h-3.5 w-3.5" />;

    default:
      return <Box className="h-3.5 w-3.5" />;
  }
}

export function getStockMovementColor(type: StockMovementResponse['type']) {
  switch (type) {
    case 'STOCK_IN':
      return 'text-green-600 bg-green-50 dark:bg-green-950/30 dark:text-green-400';
    case 'RELEASE':
      return 'text-orange-600 bg-orange-50 dark:bg-orange-950/30 dark:text-orange-400';
    case 'ADJUSTMENT':
      return 'text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-blue-400';
    default:
      return 'text-gray-600 bg-gray-50 dark:bg-gray-800 dark:text-gray-400';
  }
}

export function getStockMovementQtyColor(type: StockMovementResponse['type']) {
  switch (type) {
    case 'STOCK_IN':
    case 'RESERVE':
      return 'text-green-600 dark:text-green-400';
    case 'STOCK_OUT':
    case 'DEDUCT':
      return 'text-red-600 dark:text-red-400';
    case 'RELEASE':
      return 'text-orange-600 dark:text-orange-400';
    case 'ADJUSTMENT':
    default:
      return 'text-blue-600 dark:text-blue-400';
  }
}
