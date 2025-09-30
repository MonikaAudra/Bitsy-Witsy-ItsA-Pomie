'use client';

import { useEffect, useState, useCallback } from 'react';

type ApiQuote = {
  id: string;
  fi: string;
  en: string;
  topics: string[];
  vibe: string[];
  includesName: boolean;
  source: 'curated' | 'templated';
};

export function QuoteCard() {
  const [quote, setQuote] = useState<ApiQuote | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQuote = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch('/api/quote', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to fetch quote');
      const data: ApiQuote = await res.json();
      setQuote(data);
    } catch (e) {
      setError('Could not load a quote right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  return (
    <section aria-labelledby="quote-heading" className="w-full max-w-2xl rounded-2xl border border-neutral-200/40 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-neutral-900/60">
      <h2 id="quote-heading" className="sr-only">Quote of the moment</h2>
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">{error}</p>
      )}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-lg leading-snug text-neutral-900 dark:text-neutral-50">{loading ? '…' : quote?.fi}</p>
          <p className="text-sm leading-snug text-neutral-500 dark:text-neutral-400">{loading ? '' : quote?.en}</p>
        </div>
        <div className="shrink-0">
          <button
            type="button"
            onClick={fetchQuote}
            className="rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 active:scale-[0.98] dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
            aria-label="Get a new quote"
          >
            New quote
          </button>
        </div>
      </div>
    </section>
  );
}
