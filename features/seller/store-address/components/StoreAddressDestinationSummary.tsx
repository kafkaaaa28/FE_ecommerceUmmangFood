type StoreAddressDestinationSummaryProps = {
  label: string;
  district: string;
  city: string;
  province: string;
};

export const StoreAddressDestinationSummary = ({ label, district, city, province }: StoreAddressDestinationSummaryProps) => {
  return (
    <div className="rounded-lg border border-[#E8D8DE] bg-[#FFF9FB] p-4 text-sm text-[#4D3440]">
      <p className="font-medium text-[#31111A]">{label}</p>
      <p className="mt-1">{district}</p>
      <p>
        {city}, {province}
      </p>
    </div>
  );
};
