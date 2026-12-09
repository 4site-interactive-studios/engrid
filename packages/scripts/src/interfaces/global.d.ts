import { TranslateOptions } from "./translate-options";
import { I18nOptions } from "./i18n-options";
import { Options } from "./options";
import { UpsellOptions } from "./upsell-options";
import { ExitIntentOptions } from "./exit-intent-options";
import { EcardToTargetOptions } from "./ecard-to-target-options";
import { EmbeddedEcardOptions } from "./embedded-ecard-options";
import { IframeQueueOptions } from "./iframe-queue-options";
import { FrequencyUpsellConfig } from "./frequency-upsell-options";
import { BuildInfo } from "../build-info";

export {}; // this file needs to be a module
declare global {
  interface Window {
    pageJson: any;
    enOnSubmit: any;
    enOnError: any;
    enOnValidate: any;
    EngagingNetworks: any;
    EngridAmounts: any;
    EngridOptions: Options;
    EngridPageOptions: Options;
    EngridUpsell: UpsellOptions;
    EngridExitIntent: ExitIntentOptions;
    EngridTranslate: TranslateOptions;
    EngridI18n: I18nOptions;
    EngridEcardToTarget: EcardToTargetOptions;
    EngridEmbeddedEcard: EmbeddedEcardOptions;
    EngridIframeQueue: IframeQueueOptions;
    EngridFrequencyUpsell: FrequencyUpsellConfig;
    EngridVersion: string;
    EngridStylesVersion: string | null;
    EngridLatestVersion: string | null;
    EngridBuildInfo: BuildInfo;
    EngridLoader: {
      "repo-name"?: string;
      "repo-owner"?: string;
      assets?: string;
      engridcss?: string;
      engridjs?: string;
    };
    _NBSettings: object;
    _nb: any;
    FreshAddress: any;
    FreshAddressStatus: string;
    enVGSFields: any;
    mobileCTAButtonLabel: string;
  }
}
