import type { Lesson } from "../../engines/core";
import { javascriptGuides } from "./javascript";
import { reactGuides } from "./react";
import { nextGuides } from "./next";
import { systemGuides } from "./system";
import { fullStackGuides } from "./full-stack";

export const guides: Record<string, NonNullable<Lesson["guide"]>> = {
  ...javascriptGuides,
  ...reactGuides,
  ...nextGuides,
  ...systemGuides,
  ...fullStackGuides,
};
