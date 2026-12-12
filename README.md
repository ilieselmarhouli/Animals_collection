# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

## Public API

The application uses [Dattebayo](https://api-dattebayo.vercel.app/docs#characters) to retrieve Naruto characters.

Endpoint used by `src/services/characters-service.ts`:

```text
https://dattebayo-api.onrender.com/characters
```

The service sends no search or limit parameters. It returns the characters included in the API response; it does not fetch additional pages automatically.

## Response Type

The API returns a JSON object whose `characters` property contains an array of characters.

The application uses a single character model, defined in `src/models/character.ts`:

```ts
export type Character = {
  id: number;
  name: string;
  images: string[];
};
```

The response is typed directly in the service:

```ts
const body: { characters: Character[] } = await response.json();
return body.characters;
```

Other API fields are not included in the model because the application does not use them. There is no separate `CharacterResponse` model or data transformation. These TypeScript types do not validate the JSON at runtime.

## Data Fetching

The `fetchCharacters()` function in `src/services/characters-service.ts` returns `Promise<Character[]>`.

It checks the HTTP response status and throws an error when the response is unsuccessful. The `useCharacters()` hook in `src/hooks/use-characters.ts` manages loading, error and success states, and exposes `reload()` to retry the request.

## Filtering and Display

`CharacterFilter` and `matchesFilters()` are defined in `src/models/character.ts`. The `useCharacterFilters()` hook filters the loaded characters locally by name, ignoring case and surrounding whitespace in the search term.

`CharacterCard` displays the character name and first image (`images[0]`). A placeholder is displayed when the image is missing or fails to load.

## Error Handling

When fetching fails, the home screen displays an error message and a retry button through `CharactersStatus`. The retry button calls `reload()`.
