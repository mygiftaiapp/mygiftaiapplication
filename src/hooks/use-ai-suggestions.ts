import { useState, useEffect, useCallback } from "react";
import { AIGiftSuggestion } from "@/types/ai";
import { aiService } from "@/api/ai-functions";

interface UseAISuggestionsParams {
  occasion?: string;
  recipient?: string;
  budget?: number;
  interests?: string[];
  userId?: string;
  autoFetch?: boolean;
}

interface UseAISuggestionsReturn {
  suggestions: AIGiftSuggestion[];
  loading: boolean;
  error: string | null;
  fetchSuggestions: () => Promise<void>;
  refreshSuggestions: () => Promise<void>;
}

export function useAISuggestions(
  params: UseAISuggestionsParams,
): UseAISuggestionsReturn {
  const [suggestions, setSuggestions] = useState<AIGiftSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSuggestions = useCallback(async () => {
    if (!params.occasion || !params.recipient || !params.budget) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await aiService.generateGiftSuggestions({
        occasion: params.occasion,
        recipient: params.recipient,
        budget: params.budget,
        interests: params.interests,
        userId: params.userId,
      });

      setSuggestions(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "حدث خطأ في جلب الاقتراحات",
      );
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, [
    params.occasion,
    params.recipient,
    params.budget,
    params.interests,
    params.userId,
  ]);

  const refreshSuggestions = useCallback(async () => {
    await fetchSuggestions();
  }, [fetchSuggestions]);

  useEffect(() => {
    if (params.autoFetch !== false) {
      fetchSuggestions();
    }
  }, [fetchSuggestions, params.autoFetch]);

  return {
    suggestions,
    loading,
    error,
    fetchSuggestions,
    refreshSuggestions,
  };
}

// Hook for personalized recommendations
export function usePersonalizedRecommendations(userId?: string) {
  const [recommendations, setRecommendations] = useState<AIGiftSuggestion[]>(
    [],
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = useCallback(async () => {
    if (!userId) return;

    setLoading(true);
    setError(null);

    try {
      const result = await aiService.getPersonalizedRecommendations(userId);
      setRecommendations(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ في جلب التوصيات");
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  return {
    recommendations,
    loading,
    error,
    refreshRecommendations: fetchRecommendations,
  };
}
