import { useEffect, useState } from "react";
import type { Character } from "@/models/character";
import { subscribeToCustomCharacters } from "@/services/custom-characters-service";
import { useAuth } from "@/hooks/use-auth";

export function useCustomCharacters() {
  const { user } = useAuth();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!user) return;
    setError(false);
    return subscribeToCustomCharacters(setCharacters, () => setError(true));
  }, [user?.uid]);
  return { characters: user ? characters : [], error };
}