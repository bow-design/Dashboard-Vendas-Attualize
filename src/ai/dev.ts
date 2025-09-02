import { genkit } from "genkit";
import { googleAI } from "@genkit-ai/googleai";
import { next } from "@genkit-ai/next";

import { diagnosePlantFlow } from "./flows/diagnose-plant-flow";

export default genkit({
  plugins: [
    next(),
    googleAI({
      apiVersion: "v1beta",
    }),
  ],
  flows: [diagnosePlantFlow],
  logLevel: "debug",
  enableTracingAndMetrics: true,
});
