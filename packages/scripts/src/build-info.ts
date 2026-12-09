// Build information exposed on window, next to window.EngridVersion:
//
//   window.EngridStylesVersion  engrid-styles version the theme compiled
//   window.EngridLatestVersion  latest @4site/engrid-scripts release
//   window.EngridBuildInfo      { scriptsVersion, stylesVersion, latestVersion }
//
// The styles version comes from the CSS custom property
// --engrid-styles-version, set by engrid-styles. The latest version is
// checked on jsDelivr only in debug mode, so donors never make the request.
// Values that are not available are null.
import { AppVersion } from "./version";

export interface BuildInfo {
  scriptsVersion: string;
  stylesVersion: string | null;
  latestVersion: string | null;
}

const LATEST_URL =
  "https://data.jsdelivr.com/v1/packages/npm/@4site/engrid-scripts/resolved?specifier=latest";

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

export function getStylesVersion(): string | null {
  try {
    const raw = getComputedStyle(document.documentElement).getPropertyValue(
      "--engrid-styles-version"
    );
    return text(raw.trim().replace(/^["']|["']$/g, ""));
  } catch (e) {
    return null;
  }
}

export function getBuildInfo(): BuildInfo {
  return {
    scriptsVersion: AppVersion,
    stylesVersion: getStylesVersion(),
    latestVersion: null,
  };
}

// Resolves to the latest release, or null when it cannot be checked.
export function fetchLatestVersion(): Promise<string | null> {
  if (typeof fetch !== "function") return Promise.resolve(null);
  return fetch(LATEST_URL)
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      const version = text(data && data.version);
      return version && /^\d+\.\d+\.\d+/.test(version) ? version : null;
    })
    .catch(() => null);
}
