import {createContext} from "react";
import {characters, defaultHero} from "./constants.ts";
import type {SWContextValue} from "./types";

export const SWContext = createContext<SWContextValue>({
    hero: defaultHero,
    changeHero: (hero: string) => console.log(hero),
    title: characters[defaultHero].name,
    changeTitle: (title: string) => console.log(title),
});