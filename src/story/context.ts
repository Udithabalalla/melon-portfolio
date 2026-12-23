import { createContext, useContext } from "react";

/** Travels along the line to a scene or a piece of copy, by id. */
export const StoryContext = createContext<(id: string) => void>(() => {});
export const useGoTo = () => useContext(StoryContext);
