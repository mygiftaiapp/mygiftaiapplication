import { useState, useCallback, useMemo } from "react";

interface FilterOption {
  key: string;
  label: string;
  value: any;
  count?: number;
}

interface FilterGroup {
  key: string;
  label: string;
  type: "single" | "multiple" | "range";
  options: FilterOption[];
}

interface UseFilterParams {
  filterGroups: FilterGroup[];
  initialFilters?: Record<string, any>;
  onFiltersChange?: (filters: Record<string, any>) => void;
}

interface UseFilterReturn {
  filters: Record<string, any>;
  activeFiltersCount: number;
  setFilter: (groupKey: string, value: any) => void;
  toggleFilter: (groupKey: string, value: any) => void;
  clearFilter: (groupKey: string) => void;
  clearAllFilters: () => void;
  getFilterOptions: (groupKey: string) => FilterOption[];
  isFilterActive: (groupKey: string, value?: any) => boolean;
  getActiveFilters: () => Array<{ group: string; label: string; value: any }>;
}

export function useFilter(params: UseFilterParams): UseFilterReturn {
  const [filters, setFilters] = useState<Record<string, any>>(
    params.initialFilters || {},
  );

  const setFilter = useCallback(
    (groupKey: string, value: any) => {
      const newFilters = { ...filters, [groupKey]: value };
      setFilters(newFilters);
      params.onFiltersChange?.(newFilters);
    },
    [filters, params],
  );

  const toggleFilter = useCallback(
    (groupKey: string, value: any) => {
      const group = params.filterGroups.find((g) => g.key === groupKey);
      if (!group) return;

      let newValue;
      if (group.type === "multiple") {
        const currentValues = filters[groupKey] || [];
        if (currentValues.includes(value)) {
          newValue = currentValues.filter((v: any) => v !== value);
        } else {
          newValue = [...currentValues, value];
        }
      } else {
        newValue = filters[groupKey] === value ? undefined : value;
      }

      const newFilters = { ...filters };
      if (
        newValue === undefined ||
        (Array.isArray(newValue) && newValue.length === 0)
      ) {
        delete newFilters[groupKey];
      } else {
        newFilters[groupKey] = newValue;
      }

      setFilters(newFilters);
      params.onFiltersChange?.(newFilters);
    },
    [filters, params],
  );

  const clearFilter = useCallback(
    (groupKey: string) => {
      const newFilters = { ...filters };
      delete newFilters[groupKey];
      setFilters(newFilters);
      params.onFiltersChange?.(newFilters);
    },
    [filters, params],
  );

  const clearAllFilters = useCallback(() => {
    setFilters({});
    params.onFiltersChange?.({});
  }, [params]);

  const getFilterOptions = useCallback(
    (groupKey: string) => {
      const group = params.filterGroups.find((g) => g.key === groupKey);
      return group?.options || [];
    },
    [params.filterGroups],
  );

  const isFilterActive = useCallback(
    (groupKey: string, value?: any) => {
      const filterValue = filters[groupKey];
      if (value === undefined) {
        return filterValue !== undefined;
      }
      if (Array.isArray(filterValue)) {
        return filterValue.includes(value);
      }
      return filterValue === value;
    },
    [filters],
  );

  const activeFiltersCount = useMemo(() => {
    return Object.keys(filters).length;
  }, [filters]);

  const getActiveFilters = useCallback(() => {
    const activeFilters: Array<{ group: string; label: string; value: any }> =
      [];

    Object.entries(filters).forEach(([groupKey, value]) => {
      const group = params.filterGroups.find((g) => g.key === groupKey);
      if (!group) return;

      if (Array.isArray(value)) {
        value.forEach((v) => {
          const option = group.options.find((o) => o.value === v);
          if (option) {
            activeFilters.push({
              group: group.label,
              label: option.label,
              value: v,
            });
          }
        });
      } else {
        const option = group.options.find((o) => o.value === value);
        if (option) {
          activeFilters.push({
            group: group.label,
            label: option.label,
            value,
          });
        }
      }
    });

    return activeFilters;
  }, [filters, params.filterGroups]);

  return {
    filters,
    activeFiltersCount,
    setFilter,
    toggleFilter,
    clearFilter,
    clearAllFilters,
    getFilterOptions,
    isFilterActive,
    getActiveFilters,
  };
}

// Predefined filter configurations for common use cases
export const giftFilterGroups: FilterGroup[] = [
  {
    key: "category",
    label: "الفئة",
    type: "multiple",
    options: [
      { key: "flowers", label: "ورود", value: "ورود" },
      { key: "chocolate", label: "شوكولاتة", value: "شوكولاتة" },
      { key: "jewelry", label: "مجوهرات", value: "مجوهرات" },
      { key: "perfume", label: "عطور", value: "عطور" },
      { key: "electronics", label: "إلكترونيات", value: "إلكترونيات" },
      { key: "books", label: "كتب", value: "كتب" },
      { key: "toys", label: "ألعاب", value: "ألعاب" },
      { key: "beauty", label: "جمال", value: "جمال" },
    ],
  },
  {
    key: "priceRange",
    label: "النطاق السعري",
    type: "single",
    options: [
      { key: "under100", label: "أقل من 100 ر.س", value: { min: 0, max: 100 } },
      { key: "100-300", label: "100 - 300 ر.س", value: { min: 100, max: 300 } },
      { key: "300-500", label: "300 - 500 ر.س", value: { min: 300, max: 500 } },
      {
        key: "500-1000",
        label: "500 - 1000 ر.س",
        value: { min: 500, max: 1000 },
      },
      {
        key: "over1000",
        label: "أكثر من 1000 ر.س",
        value: { min: 1000, max: Infinity },
      },
    ],
  },
  {
    key: "occasion",
    label: "المناسبة",
    type: "single",
    options: [
      { key: "birthday", label: "عيد ميلاد", value: "عيد ميلاد" },
      { key: "anniversary", label: "ذكرى زواج", value: "ذكرى زواج" },
      { key: "graduation", label: "تخرج", value: "تخرج" },
      { key: "valentine", label: "عيد الحب", value: "عيد الحب" },
      { key: "mother", label: "عيد الأم", value: "عيد الأم" },
      { key: "father", label: "عيد الأب", value: "عيد الأب" },
      { key: "wedding", label: "زواج", value: "زواج" },
    ],
  },
  {
    key: "recipient",
    label: "المستلم",
    type: "single",
    options: [
      { key: "mother", label: "الأم", value: "الأم" },
      { key: "father", label: "الأب", value: "الأب" },
      { key: "spouse", label: "الزوج/الزوجة", value: "الزوج/الزوجة" },
      { key: "child", label: "الطفل", value: "الطفل" },
      { key: "friend", label: "صديق", value: "صديق" },
      { key: "colleague", label: "زميل عمل", value: "زميل عمل" },
      { key: "relative", label: "قريب", value: "قريب" },
    ],
  },
  {
    key: "delivery",
    label: "التوصيل",
    type: "multiple",
    options: [
      { key: "fast", label: "توصيل سريع", value: "fast" },
      { key: "free", label: "توصيل مجاني", value: "free" },
      { key: "scheduled", label: "توصيل مجدول", value: "scheduled" },
    ],
  },
];
