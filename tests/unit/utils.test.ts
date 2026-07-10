import { describe, expect, it } from "vitest";
import { formatCurrency, formatPercent, formatScore, formatAge } from "@/lib/utils/formatting";
import { getScoreColor, getScoreLabel, getScoreBgClass } from "@/lib/utils/score-colors";
import { validateSettings } from "@/lib/mock/settings-service";
import { DEFAULT_SETTINGS } from "@/lib/contracts/settings";
import { parseTokenFeedFilters } from "@/lib/mock/token-service";
import { getTokenFeed } from "@/lib/mock/token-service";
import { previewWalletImport } from "@/lib/mock/wallet-service";
import {
  deduplicateAddresses,
  isValidSolanaAddress,
  parseAddressLines,
} from "@/lib/utils/solana-address";

describe("formatting", () => {
  it("formats currency compactly", () => {
    expect(formatCurrency(1_500_000, true)).toBe("$1.5M");
    expect(formatCurrency(8400, true)).toBe("$8.4K");
  });

  it("formats scores with padding", () => {
    expect(formatScore(5)).toBe("05");
    expect(formatScore(71)).toBe("71");
  });

  it("formats age", () => {
    expect(formatAge(14)).toBe("14m");
    expect(formatAge(90)).toBe("1h 30m");
  });

  it("formats percent", () => {
    expect(formatPercent(22.456)).toBe("22.5%");
  });
});

describe("score colors", () => {
  it("returns risk colors", () => {
    expect(getScoreColor(80, "risk")).toBe("var(--negative)");
    expect(getScoreColor(20, "risk")).toBe("var(--positive)");
  });

  it("returns momentum colors", () => {
    expect(getScoreColor(75, "momentum")).toBe("var(--positive)");
  });

  it("returns labels", () => {
    expect(getScoreLabel(80, "risk")).toContain("High");
  });

  it("returns bg classes", () => {
    expect(getScoreBgClass(80, "risk")).toContain("negative");
  });
});

describe("settings validation", () => {
  it("validates default settings", () => {
    expect(validateSettings(DEFAULT_SETTINGS)).toEqual(DEFAULT_SETTINGS);
  });

  it("rejects invalid observation range", () => {
    expect(() =>
      validateSettings({ ...DEFAULT_SETTINGS, observationMinMinutes: 0 })
    ).toThrow();
  });
});

describe("filter parsing", () => {
  it("parses URL search params", () => {
    const filters = parseTokenFeedFilters({
      search: "velvet",
      riskMin: "30",
      alertOnly: "true",
    });
    expect(filters.search).toBe("velvet");
    expect(filters.riskMin).toBe(30);
    expect(filters.alertOnly).toBe(true);
  });
});

describe("mock token service", () => {
  it("returns demo tokens", async () => {
    const tokens = await getTokenFeed();
    expect(tokens.length).toBeGreaterThan(0);
    expect(tokens.every((t) => t.address.startsWith("Demo"))).toBe(true);
  });

  it("filters by search", async () => {
    const tokens = await getTokenFeed({ search: "Velvet" });
    expect(tokens.some((t) => t.name === "Velvet Ray")).toBe(true);
  });
});

describe("solana address validation", () => {
  it("validates base58 addresses", () => {
    expect(isValidSolanaAddress("DemoWkt1xKp2nQwR4vKs8yTf3hJc6mB9aE1uG5i")).toBe(true);
    expect(isValidSolanaAddress("invalid!")).toBe(false);
    expect(isValidSolanaAddress("")).toBe(false);
  });

  it("deduplicates addresses", () => {
    const result = deduplicateAddresses([
      "DemoWkt1xKp2nQwR4vKs8yTf3hJc6mB9aE1uG5i",
      "DemoWkt1xKp2nQwR4vKs8yTf3hJc6mB9aE1uG5i",
    ]);
    expect(result).toHaveLength(1);
  });

  it("parses address lines", () => {
    const lines = parseAddressLines("addr1\naddr2, addr3");
    expect(lines).toEqual(["addr1", "addr2", "addr3"]);
  });
});

describe("wallet import preview", () => {
  it("separates valid and invalid addresses", async () => {
    const preview = await previewWalletImport([
      "DemoWkt9nFp8qWxT6uKs1yHj5cM2bA7eR4vL9oG3iP",
      "not-valid!",
    ]);
    expect(preview.valid).toHaveLength(1);
    expect(preview.invalid).toHaveLength(1);
  });

  it("detects duplicates against existing demo wallets", async () => {
    const preview = await previewWalletImport([
      "DemoWkt1xKp2nQwR4vKs8yTf3hJc6mB9aE1uG5i",
    ]);
    expect(preview.duplicates).toHaveLength(1);
  });
});

describe("private seed protection", () => {
  const PRIVATE_SEEDS = [
    "aVfVePeZGFBbgp8DZVv22ZaXY8KkEPVMoqEB9JqfLjP",
    "C29dD6oq6dSscygMysyeCXGMibjSRDMSeg6wGvsgU9yj",
    "8WovZ4WofnAM2jp8wBDbyyShBHgQDQxfuHMncHJRmAmq",
    "CFtUrTLrHrPgCPmzQoiej8KkyzWuVfg95CYxbJTNAcGo",
    "CjvC1QZhtoYsFXPuCuoJJxk1q493DdUVbEvjTKYUB6iP",
    "4Me2VZ2F46wc9msm5NspBCmT73j53wLTg8NQ7xofwhVg",
  ];

  it("demo tokens do not contain private seed addresses", async () => {
    const tokens = await getTokenFeed();
    for (const seed of PRIVATE_SEEDS) {
      expect(tokens.some((t) => t.address === seed)).toBe(false);
    }
  });

  it("demo data uses Demo prefix addresses only", async () => {
    const tokens = await getTokenFeed();
    expect(tokens.every((t) => t.address.startsWith("Demo"))).toBe(true);
  });
});
