import { useState, useCallback, useEffect } from "react";
import { AISearchQuery, AISearchResult } from "@/types/ai";
import { aiService } from "@/api/ai-functions";
import { useDebounce } from "./use-debounce";

interface UseSearchParams {
  initialQuery?: string;
  filters?: {
    category?: string;
    priceRange?: { min: number; max: number };
    occasion?: string;
    recipient?: string;
  };
  userId?: string;
  debounceMs?: number;
  autoSearch?: boolean;
}

interface UseSearchReturn {
  query: string;
  results: AISearchResult | null;
  loading: boolean;
  error: string | null;
  setQuery: (query: string) => void;
  setFilters: (filters: UseSearchParams["filters"]) => void;
  search: (searchQuery?: string) => Promise<void>;
  clearResults: () => void;
}

export function useSearch(params: UseSearchParams = {}): UseSearchReturn {
  const [query, setQuery] = useState(params.initialQuery || "");
  const [filters, setFilters] = useState(params.filters || {});
  const [results, setResults] = useState<AISearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, params.debounceMs || 300);

  const search = useCallback(
    async (searchQuery?: string) => {
      const queryToSearch = searchQuery || query;

      if (!queryToSearch.trim()) {
        setResults(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const searchParams: AISearchQuery = {
          query: queryToSearch,
          filters,
          context: {
            userId: params.userId,
            sessionId: `session-${Date.now()}`,
            timestamp: new Date(),
          },
        };

        const searchResults = await aiService.searchGifts(searchParams);
        setResults(searchResults);
      } catch (err) {
        setError(err instanceof Error ? err.message : "حدث خطأ في البحث");
        setResults(null);
      } finally {
        setLoading(false);
      }
    },
    [query, filters, params.userId],
  );

  const clearResults = useCallback(() => {
    setResults(null);
    setError(null);
  }, []);

  // Auto search when debounced query changes
  useEffect(() => {
    if (params.autoSearch !== false && debouncedQuery) {
      search(debouncedQuery);
    }
  }, [debouncedQuery, search, params.autoSearch]);

  return {
    query,
    results,
    loading,
    error,
    setQuery,
    setFilters,
    search,
    clearResults,
  };
}

// Hook for search suggestions
export function useSearchSuggestions(query: string) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 200);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setSuggestions([]);
      return;
    }

    setLoading(true);

    // Mock suggestions - replace with actual API call
    const mockSuggestions = [
      "ورود حمراء",
      "شوكولاتة فاخرة",
      "ساعات ذكية",
      "عطور رجالية",
      "مجوهرات نسائية",
      "ألعاب أطفال",
      "كتب ثقافية",
      "هدايا رومانسية",
      "إكسسوارات",
      "منتجات العناية",
    ]
      .filter((suggestion) =>
        suggestion.toLowerCase().includes(debouncedQuery.toLowerCase()),
      )
      .slice(0, 5);

    setTimeout(() => {
      setSuggestions(mockSuggestions);
      setLoading(false);
    }, 100);
  }, [debouncedQuery]);

  return { suggestions, loading };
}
