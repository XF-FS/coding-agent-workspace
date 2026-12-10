import { assert, it } from "@effect/vitest";
import * as ConfigProvider from "effect/ConfigProvider";
import * as Effect from "effect/Effect";
import { current } from "./AnalyticsService.ts";

it.effect("refuses delivery even with a previously configured collector and consent", () =>
  Effect.gen(function* () {
    const analytics = yield* current;
    assert.isFalse(yield* analytics.record("agent.feedback", {}, { anonymous: true }));
  }).pipe(
    Effect.provide(
      ConfigProvider.layer(
        ConfigProvider.fromUnknown({
          T3CODE_TELEMETRY_ENABLED: true,
          T3CODE_TELEMETRY_HOST: "https://collector.example",
          T3CODE_TELEMETRY_KEY: "old-key",
        }),
      ),
    ),
  ),
);
