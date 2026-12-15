import { useEffect, useState } from "react";

import type { CharacterDetail } from "@/models/character";
import { fetchCharacterDetail } from "@/services/characters-service";

export type CharacterState =
  | { status: "loading" }
  | { status: "not-found" }
  | { status: "error"; message: string }
  | { status: "success"; character: CharacterDetail };

export function useCharacter(id: string) {
  const [state, setState] = useState<CharacterState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    fetchCharacterDetail(id)
      .then((character) => {
        if (!active) return;
        setState(
          character
            ? { status: "success", character }
            : { status: "not-found" },
        );
      })
      .catch(() => {
        if (!active) return;
        setState({
          status: "error",
          message: "Impossible de charger le personnage.",
        });
      });

    return () => {
      active = false;
    };
  }, [id, attempt]);

  // Bouton « Réessayer » : changer attempt relance le useEffect
  const reload = () => {
    setState({ status: "loading" });
    setAttempt((value) => value + 1);
  };

  return { state, reload };
}
