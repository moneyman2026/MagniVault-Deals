"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import { useDebounce } from "@/hooks/use-debounce"; 

// This is a placeholder for a search hook.
// In a real app, this would fetch from an API.
const useSearch = (query: string) => {
  const [results, setResults] = useState<string[]>([]);
  useEffect(() => {
    if (query) {
      // Simulate API call
      setTimeout(() => {
        setResults([
          `Resultado para "${query}" 1`,
          `Resultado para "${query}" 2`,
          `Resultado para "${query}" 3`,
        ]);
      }, 300);
    } else {
      setResults([]);
    }
  }, [query]);
  return results;
};


export function SearchDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const searchResults = useSearch(debouncedQuery);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Buscar Produtos</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="O que você está procurando?"
            className="pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="mt-4 space-y-2">
            {searchResults.length > 0 ? (
                searchResults.map((result) => <div key={result} className="p-2 hover:bg-accent rounded-md">{result}</div>)
            ) : (
                debouncedQuery && <p className="text-sm text-muted-foreground text-center">Nenhum resultado encontrado.</p>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
