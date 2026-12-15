import { useEffect, useState } from "react";
import type { CharacterDetail } from "@/models/character";
import { subscribeToCustomCharacters } from "@/services/custom-characters-service";
import { useAuth } from "@/hooks/use-auth";

export function useCustomCharacters() {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const [result, setResult] = useState<{
    uid: string;
    characters: CharacterDetail[];
    error: boolean;
  } | null>(null);
  useEffect(() => {
    if (!uid) return;
    let active = true;
    const unsubscribe = subscribeToCustomCharacters(
      uid,
      (characters) => {
        if (active) setResult({ uid, characters, error: false });
      },
      () => {
        if (active) setResult({ uid, characters: [], error: true });
      },
    );
    return () => {
      active = false;
      unsubscribe();
    };
  }, [uid]);
  return {
    characters: uid && result?.uid === uid ? result.characters : [],
    error: uid && result?.uid === uid ? result.error : false,
  };
}
