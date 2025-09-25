'use client';

interface ServiceFiltersProps {
  serviceFilter: string;
  setServiceFilter: (service: string) => void;
  priceFilter: number;
  setPriceFilter: (price: number) => void;
  resetPage: () => void;
}

// A list of unique service types to generate filter buttons.
// In a real app, this might come from its own API endpoint.
const SERVICE_TYPES = ["Plumber", "Electrician", "Roofer", "Mason", "Painter"];

export default function ServiceFilters({
  serviceFilter,
  setServiceFilter,
  priceFilter,
  setPriceFilter,
  resetPage,
}: ServiceFiltersProps) {
  
  const handleServiceChange = (service: string) => {
    setServiceFilter(service);
    resetPage(); // Reset to page 1 when filter changes
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPriceFilter(Number(e.target.value));
    resetPage();
  };
  
  return (
    <div className='mb-12 p-6 bg-white rounded-lg shadow-md border border-gray-200'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
        <div>
          <h3 className='text-lg font-semibold text-gray-700 mb-3'>Service Type</h3>
          <div className='flex flex-wrap gap-2'>
            <button
              onClick={() => handleServiceChange('all')}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                serviceFilter === 'all'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {SERVICE_TYPES.map((service) => (
              <button
                key={service}
                onClick={() => handleServiceChange(service)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  serviceFilter === service
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {service}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className='text-lg font-semibold text-gray-700 mb-3'>
            Max Price per Day: <span className='font-extrabold text-blue-600'>₹{priceFilter}</span>
          </h3>
          <input
            type='range'
            min='500'
            max='5000'
            step='100'
            value={priceFilter}
            onChange={handlePriceChange}
            className='w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600'
          />
          <div className='flex justify-between text-xs text-gray-500 mt-1'>
            <span>₹500</span>
            <span>₹5000</span>
          </div>
        </div>
      </div>
    </div>
  );
}