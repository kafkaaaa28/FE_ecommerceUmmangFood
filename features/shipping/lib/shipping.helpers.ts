import type { CachedShippingOption, ShippingCostResponse, ShippingOption } from '../types/shipping.types';

export function buildCheckoutShippingWeight(totalWeightGram: number) {
  return String(Math.max(1, Math.ceil(totalWeightGram / 1000)));
}

export function buildShippingOptionKey(courierCode: string, serviceCode: string) {
  return `${courierCode}:${serviceCode}`;
}

function isCachedShippingOption(value: unknown): value is CachedShippingOption {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return typeof record.courierCode === 'string' && typeof record.service === 'string';
}

function normalizeCachedShippingOptions(options: CachedShippingOption[]): ShippingOption[] {
  return options.map((option) => ({
    key: buildShippingOptionKey(option.courierCode, option.service),
    courierCode: option.courierCode,
    courierName: option.courierName,
    serviceCode: option.service,
    serviceName: option.courierName,
    serviceType: option.description,
    price: Number(option.cost) || 0,
    estimated: option.etd,
  }));
}

function normalizeBinderbyteShippingOptions(response: ShippingCostResponse): ShippingOption[] {
  if (!response?.data?.results) {
    return [];
  }

  return response.data.results.flatMap((result) =>
    result.costs.map((cost) => ({
      key: buildShippingOptionKey(result.code, cost.service),
      courierCode: result.code,
      courierName: result.name,
      serviceCode: cost.service,
      serviceName: cost.name,
      serviceType: cost.type,
      price: Number(cost.price) || 0,
      estimated: cost.estimated,
    })),
  );
}

export function flattenShippingOptions(response: unknown): ShippingOption[] {
  if (!response) {
    return [];
  }

  if (Array.isArray(response) && response.every(isCachedShippingOption)) {
    return normalizeCachedShippingOptions(response);
  }

  if (typeof response === 'object' && response !== null) {
    const record = response as Record<string, unknown>;

    if (Array.isArray(record.data) && record.data.every(isCachedShippingOption)) {
      return normalizeCachedShippingOptions(record.data);
    }
  }

  return normalizeBinderbyteShippingOptions(response as ShippingCostResponse);
}

export function getDefaultShippingOptionKey(options: ShippingOption[]) {
  return options[0]?.key ?? '';
}
