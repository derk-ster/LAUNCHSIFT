import {
  DEFAULT_SETTINGS,
  userSettingsSchema,
  type UserSettings,
} from "@/lib/contracts/settings";

const STORAGE_KEY = "launchsift-settings";

const DEV_DELAY = process.env.NODE_ENV === "development" ? 150 : 0;

async function delay(ms: number) {
  if (ms <= 0) return;
  await new Promise((r) => setTimeout(r, ms));
}

export async function getUserSettings(): Promise<UserSettings> {
  await delay(DEV_DELAY);
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return userSettingsSchema.parse(JSON.parse(raw));
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function updateUserSettings(settings: UserSettings): Promise<UserSettings> {
  await delay(DEV_DELAY);
  const parsed = userSettingsSchema.parse(settings);
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  }
  return parsed;
}

export function validateSettings(data: unknown): UserSettings {
  return userSettingsSchema.parse(data);
}
