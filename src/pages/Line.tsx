import { StoryStage } from "../story/StoryStage";
import { contactScene } from "../story/scenes/Contact";
import { designScene } from "../story/scenes/Design";
import { hero } from "../story/scenes/Hero";
import { ideasScene } from "../story/scenes/Ideas";
import { interfacesScene } from "../story/scenes/Interfaces";
import { peopleScene } from "../story/scenes/People";

const scenes = [hero, ideasScene, designScene, interfacesScene, peopleScene, contactScene];

export function Line() {
  return <StoryStage scenes={scenes} />;
}
