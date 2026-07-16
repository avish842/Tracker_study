import { useState, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { globalSearch } from '../api/searchApi';
import useDebounce from './useDebounce';

export function useSearch(externalQuery) {
  const [internalQuery, setInternalQuery] = useState('');
  
  const query = externalQuery !== undefined ? externalQuery : internalQuery;
  const debouncedQuery = useDebounce(query, 300);

  const { data, isLoading } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => globalSearch(debouncedQuery),
    enabled: Boolean(debouncedQuery && debouncedQuery.length >= 2),
    staleTime: 30000,
  });

  const clearSearch = useCallback(() => {
    setInternalQuery('');
  }, []);

  return {
    query: internalQuery,
    setQuery: setInternalQuery,
    results: data?.data || [],
    isLoading,
    clearSearch,
  };
}

export default useSearch;
