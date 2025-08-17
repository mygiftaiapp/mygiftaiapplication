import { useState, useCallback, useMemo } from "react";

interface SortOption {
  key: string;
  label: string;
  field: string;
  direction: "asc" | "desc";
}

interface UseSortParams<T> {
  data: T[];
  sortOptions: SortOption[];
  defaultSort?: string;
  onSortChange?: (sortKey: string, data: T[]) => void;
}

interface UseSortReturn<T> {
  sortedData: T[];
  currentSort: string;
  setSortBy: (sortKey: string) => void;
  getSortOptions: () => SortOption[];
  getCurrentSortOption: () => SortOption | undefined;
}

export function useSort<T extends Record<string, any>>(
  params: UseSortParams<T>,
): UseSortReturn<T> {
  const [currentSort, setCurrentSort] = useState(
    params.defaultSort || params.sortOptions[0]?.key || "",
  );

  const setSortBy = useCallback((sortKey: string) => {
    setCurrentSort(sortKey);
  }, []);

  const getCurrentSortOption = useCallback(() => {
    return params.sortOptions.find((option) => option.key === currentSort);
  }, [params.sortOptions, currentSort]);

  const sortedData = useMemo(() => {
    const sortOption = getCurrentSortOption();
    if (!sortOption) return params.data;

    const sorted = [...params.data].sort((a, b) => {
      const aValue = getNestedValue(a, sortOption.field);
      const bValue = getNestedValue(b, sortOption.field);

      // Handle different data types
      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortOption.direction === "asc"
          ? aValue - bValue
          : bValue - aValue;
      }

      if (aValue instanceof Date && bValue instanceof Date) {
        return sortOption.direction === "asc"
          ? aValue.getTime() - bValue.getTime()
          : bValue.getTime() - aValue.getTime();
      }

      // String comparison
      const aStr = String(aValue || "").toLowerCase();
      const bStr = String(bValue || "").toLowerCase();

      if (sortOption.direction === "asc") {
        return aStr.localeCompare(bStr, "ar");
      } else {
        return bStr.localeCompare(aStr, "ar");
      }
    });

    params.onSortChange?.(currentSort, sorted);
    return sorted;
  }, [params.data, currentSort, getCurrentSortOption, params]);

  const getSortOptions = useCallback(() => {
    return params.sortOptions;
  }, [params.sortOptions]);

  return {
    sortedData,
    currentSort,
    setSortBy,
    getSortOptions,
    getCurrentSortOption,
  };
}

// Helper function to get nested object values
function getNestedValue(obj: any, path: string): any {
  return path.split(".").reduce((current, key) => current?.[key], obj);
}

// Predefined sort options for common use cases
export const giftSortOptions: SortOption[] = [
  {
    key: "relevance",
    label: "الأكثر صلة",
    field: "confidence",
    direction: "desc",
  },
  {
    key: "price_low_high",
    label: "السعر: من الأقل للأعلى",
    field: "price",
    direction: "asc",
  },
  {
    key: "price_high_low",
    label: "السعر: من الأعلى للأقل",
    field: "price",
    direction: "desc",
  },
  {
    key: "name_asc",
    label: "الاسم: أ - ي",
    field: "title",
    direction: "asc",
  },
  {
    key: "name_desc",
    label: "الاسم: ي - أ",
    field: "title",
    direction: "desc",
  },
  {
    key: "rating",
    label: "الأعلى تقييماً",
    field: "rating",
    direction: "desc",
  },
  {
    key: "newest",
    label: "الأحدث",
    field: "createdAt",
    direction: "desc",
  },
];

export const orderSortOptions: SortOption[] = [
  {
    key: "newest",
    label: "الأحدث",
    field: "createdAt",
    direction: "desc",
  },
  {
    key: "oldest",
    label: "الأقدم",
    field: "createdAt",
    direction: "asc",
  },
  {
    key: "amount_high_low",
    label: "المبلغ: من الأعلى للأقل",
    field: "totals.total",
    direction: "desc",
  },
  {
    key: "amount_low_high",
    label: "المبلغ: من الأقل للأعلى",
    field: "totals.total",
    direction: "asc",
  },
  {
    key: "status",
    label: "الحالة",
    field: "status",
    direction: "asc",
  },
];

export const storeSortOptions: SortOption[] = [
  {
    key: "rating",
    label: "الأعلى تقييماً",
    field: "rating.average",
    direction: "desc",
  },
  {
    key: "name_asc",
    label: "الاسم: أ - ي",
    field: "name",
    direction: "asc",
  },
  {
    key: "delivery_fee",
    label: "رسوم التوصيل",
    field: "settings.deliveryFee",
    direction: "asc",
  },
  {
    key: "delivery_time",
    label: "وقت التوصيل",
    field: "settings.estimatedDeliveryTime",
    direction: "asc",
  },
];
