import { useCreateStockMovement } from '../hooks/use-stock-movements';
import { stockMovementSchema, StockMovementSchema } from '../schema/stock-movements.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { buildStockMovementPayload } from '../lib/stock-movement.helpers';
import { ProductVariant } from '../../variants/types/variants.types';
const DEFAULT_VALUES: StockMovementSchema = {
  inventoryId: '',
  type: 'ADJUSTMENT',
  qty: 1,
  note: '',
};
type CreateStockMovementControllerProps = {
  productId: string;
  variant: ProductVariant;
};
export const CreateStockMovementController = ({ variant, productId }: CreateStockMovementControllerProps) => {
  const createMutation = useCreateStockMovement();
  const form = useForm<StockMovementSchema>({
    resolver: zodResolver(stockMovementSchema),
    defaultValues: {
      inventoryId: variant.inventory?.id ?? '',
      type: 'STOCK_IN',
      qty: 0,
      note: '',
    },
  });

  const onSubmit = (values: StockMovementSchema) => {
    createMutation.mutate(
      {
        productId,
        data: buildStockMovementPayload(values),
      },
      {
        onSuccess: () => {
          form.reset(DEFAULT_VALUES);
        },
      },
    );
  };
  return {
    form,
    createMutation,
    onSubmit,
  };
};
