import { Stack, useLocalSearchParams } from "expo-router";

import { CharacterDetailView } from "@/components/character-detail-view";
import { CharactersStatus } from "@/components/characters-status";
import { NotFoundMessage } from "@/components/not-found-message";
import { useCharacter } from "@/hooks/use-character";

export default function CharacterScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, reload } = useCharacter(id);

  const title =
    state.status === "success"
      ? state.character.name
      : state.status === "not-found"
        ? "Personnage introuvable"
        : "Personnage";

  return (
    <>
      <Stack.Screen options={{ title }} />
      {state.status === "loading" && <CharactersStatus status="loading" />}
      {state.status === "error" && (
        <CharactersStatus
          status="error"
          message={state.message}
          onRetry={reload}
        />
      )}
      {state.status === "not-found" && (
        <NotFoundMessage
          title="Personnage introuvable"
          message="Aucun personnage ne correspond à cet identifiant."
        />
      )}
      {state.status === "success" && (
        <CharacterDetailView character={state.character} />
      )}
    </>
  );
}
