import { describe, it, expect } from 'vitest';
import {
  buildCheckoutShippingWeight,
  buildShippingOptionKey,
  flattenShippingOptions,
  getDefaultShippingOptionKey,
} from './shipping.helpers';
import type { ShippingCostResponse, ShippingOption, CachedShippingOption } from '../types/shipping.types';

describe('buildCheckoutShippingWeight', () => {
  it('converts gram to kg (ceil)', () => {
    expect(buildCheckoutShippingWeight(1500)).toBe('2');
  });

  it('returns 1 for weight under 1000', () => {
    expect(buildCheckoutShippingWeight(500)).toBe('1');
  });

  it('returns 1 for empty weight', () => {
    expect(buildCheckoutShippingWeight(0)).toBe('1');
  });

  it('handles exact kg', () => {
    expect(buildCheckoutShippingWeight(2000)).toBe('2');
  });
});

describe('buildShippingOptionKey', () => {
  it('builds courier:service key', () => {
    expect(buildShippingOptionKey('jne', 'REG')).toBe('jne:REG');
  });
});

describe('flattenShippingOptions', () => {
  it('normalizes cached options from array', () => {
    const cached: CachedShippingOption[] = [
      { courierCode: 'jne', courierName: 'JNE', service: 'REG', description: 'Reguler', cost: 15000, etd: '2-3' },
    ];
    const result = flattenShippingOptions(cached);
    expect(result).toHaveLength(1);
    expect(result[0].key).toBe('jne:REG');
    expect(result[0].price).toBe(15000);
  });

  it('normalizes cached options from { data: [...] }', () => {
    const cached: CachedShippingOption[] = [
      { courierCode: 'sicepat', courierName: 'SiCepat', service: 'BEST', description: 'Express', cost: 25000, etd: '1' },
    ];
    const result = flattenShippingOptions({ data: cached });
    expect(result).toHaveLength(1);
    expect(result[0].key).toBe('sicepat:BEST');
  });

  it('normalizes binderbyte shipping response', () => {
    const binderbyte: ShippingCostResponse = {
      code: '200',
      message: 'ok',
      data: {
        origin: { id: '1', label: 'Jakarta' },
        destination: { id: '2', label: 'Bandung' },
        weight: '1500',
        results: [
          {
            code: 'jne',
            name: 'JNE',
            costs: [
              { code: 'jne', name: 'JNE', service: 'REG', type: 'Reguler', price: '15000', estimated: '2-3' },
            ],
          },
        ],
      },
    };
    const result = flattenShippingOptions(binderbyte);
    expect(result).toHaveLength(1);
    expect(result[0].key).toBe('jne:REG');
    expect(result[0].price).toBe(15000);
  });

  it('returns empty for null', () => {
    expect(flattenShippingOptions(null)).toEqual([]);
  });

  it('returns empty for undefined', () => {
    expect(flattenShippingOptions(undefined)).toEqual([]);
  });
});

describe('getDefaultShippingOptionKey', () => {
  it('returns first option key', () => {
    const options: ShippingOption[] = [
      { key: 'jne:REG', courierCode: 'jne', courierName: 'JNE', serviceCode: 'REG', serviceName: 'Reguler', serviceType: '', price: 10000, estimated: '2-3' },
      { key: 'jne:YES', courierCode: 'jne', courierName: 'JNE', serviceCode: 'YES', serviceName: 'Yes', serviceType: '', price: 20000, estimated: '1' },
    ];
    expect(getDefaultShippingOptionKey(options)).toBe('jne:REG');
  });

  it('returns empty for empty array', () => {
    expect(getDefaultShippingOptionKey([])).toBe('');
  });
});
