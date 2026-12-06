
"use client";

interface EquipmentFiltersProps {
  selectedCategories: string[];
  setSelectedCategories: (value: string[]) => void;
  maxPrice: number;
  setMaxPrice: (value: number) => void;
  availableOnly: boolean;
  setAvailableOnly: (value: boolean) => void;
  rentalType: string;
  setRentalType: (value: string) => void;
}

const categories = [
  "Construction",
  "Photography",
  "Vehicles",
  "Agriculture",
  "Tools & Machinery",
  "Electronics",
];

export default function EquipmentFilters({
  selectedCategories,
  setSelectedCategories,
  maxPrice,
  setMaxPrice,
  availableOnly,
  setAvailableOnly,
  rentalType,
  setRentalType,
}: EquipmentFiltersProps) {
  const toggleCategory = (category: string) => {
    setSelectedCategories(
      selectedCategories.includes(category)
        ? selectedCategories.filter((item) => item !== category)
        : [...selectedCategories, category]
    );
  };

  return (
    <aside className="rounded-xl border border-[#E9E5DE] bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>

        <button
          onClick={() => {
            setSelectedCategories([]);
            setMaxPrice(10000);
            setAvailableOnly(false);
            setRentalType("All");
          }}
          className="text-xs text-[#7D7872]"
        >
          Clear all
        </button>
      </div>

      <div className="mt-7 border-t border-[#E9E5DE] pt-5">
        <h3 className="mb-4 text-sm font-semibold">Category</h3>

        <div className="space-y-3">
          {categories.map((category) => (
            <label key={category} className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => toggleCategory(category)}
                className="h-4 w-4 accent-[#1E2022]"
              />
              {category}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-7 border-t border-[#E9E5DE] pt-5">
        <h3 className="mb-4 text-sm font-semibold">Maximum Price</h3>

        <input
          type="range"
          min="500"
          max="10000"
          step="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#1E2022]"
        />

        <p className="mt-3 text-right text-xs font-semibold">
          ৳{maxPrice.toLocaleString("en-BD")}
        </p>
      </div>

      <div className="mt-7 border-t border-[#E9E5DE] pt-5">
        <h3 className="mb-4 text-sm font-semibold">Availability</h3>

        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
            className="h-4 w-4 accent-[#1E2022]"
          />
          Available only
        </label>
      </div>

      <div className="mt-7 border-t border-[#E9E5DE] pt-5">
        <h3 className="mb-4 text-sm font-semibold">Rental Type</h3>

        <select
          value={rentalType}
          onChange={(e) => setRentalType(e.target.value)}
          className="w-full rounded-lg border border-[#E9E5DE] bg-white p-3 text-sm"
        >
          <option value="All">All types</option>
          <option value="Hourly">Hourly</option>
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
        </select>
      </div>
    </aside>
  );
}
