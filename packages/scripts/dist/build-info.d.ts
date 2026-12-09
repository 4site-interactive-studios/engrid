export interface BuildInfo {
    scriptsVersion: string;
    stylesVersion: string | null;
    latestVersion: string | null;
}
export declare function getStylesVersion(): string | null;
export declare function getBuildInfo(): BuildInfo;
export declare function fetchLatestVersion(): Promise<string | null>;
