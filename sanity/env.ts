const required = [
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  "NEXT_PUBLIC_SANITY_DATASET"
] as const;

type RequiredKey = (typeof required)[number];

function readEnv(key: RequiredKey) {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  return value;
}

export const sanityEnv = {
  projectId: readEnv("NEXT_PUBLIC_SANITY_PROJECT_ID"),
  dataset: readEnv("NEXT_PUBLIC_SANITY_DATASET"),
  apiVersion: "2025-02-19",
  readToken: process.env.SANITY_API_READ_TOKEN,
  writeToken: process.env.SANITY_API_WRITE_TOKEN
};
