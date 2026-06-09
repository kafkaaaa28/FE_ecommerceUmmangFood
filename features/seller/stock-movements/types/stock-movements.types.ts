export type StockMovementType = 'STOCK_IN' | 'STOCK_OUT' | 'ADJUSTMENT' | 'RESERVE' | 'RELEASE' | 'DEDUCT';

export type UserStockMovementType = Extract<StockMovementType, 'STOCK_IN' | 'STOCK_OUT' | 'ADJUSTMENT'>;

export type StockMovementInput = {
  inventoryId: string;
  type: StockMovementType;
  qty: number;
  note?: string | null;
  refType?: string | null;
  refId?: string | null;
};

export type StockMovementUpdateInput = Partial<Omit<StockMovementInput, 'inventoryId'>> & {
  inventoryId?: never;
};

export type StockMovementActorSummary = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
};

export type StockMovementResponse = {
  id: string;
  inventoryId: string;
  type: StockMovementType;
  qty: number;
  note: string | null;
  refType: string | null;
  refId: string | null;
  actorId: string | null;
  actor: StockMovementActorSummary | null;
  createdAt: string;
};

export type StockMovementListQuery = {
  inventoryId?: string;
  type?: StockMovementType;
};
