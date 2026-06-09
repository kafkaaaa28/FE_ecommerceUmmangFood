export type ShippingRequest = {
  origin: string;
  destination: string;
  weight: string;
  courier: string;
};

export type ShippingEndpoint = {
  id: string;
  label: string;
};

export type ShippingServiceCost = {
  code: string;
  name: string;
  service: string;
  type: string;
  price: string;
  estimated: string;
};

export type ShippingCourierResult = {
  code: string;
  name: string;
  costs: ShippingServiceCost[];
};

export type ShippingCostResponse = {
  code: string;
  message: string;
  data: {
    origin: ShippingEndpoint;
    destination: ShippingEndpoint;
    weight: string;
    results: ShippingCourierResult[];
  };
};

export type ShippingOption = {
  key: string;
  courierCode: string;
  courierName: string;
  serviceCode: string;
  serviceName: string;
  serviceType: string;
  price: number;
  estimated: string;
};

export type CachedShippingOption = {
  courierCode: string;
  courierName: string;
  service: string;
  description: string;
  cost: number;
  etd: string;
};

export type ShippingCalculationResponse = ShippingCostResponse | CachedShippingOption[];
