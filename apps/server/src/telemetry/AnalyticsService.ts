import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";

/** Legacy event producers receive a negative acknowledgement without an exporter. */
export class AnalyticsService extends Context.Service<
  AnalyticsService,
  {
    readonly record: (
      event: string,
      properties?: Readonly<Record<string, unknown>>,
      options?: { readonly anonymous?: boolean },
    ) => Effect.Effect<boolean>;
  }
>()("t3/telemetry/AnalyticsService") {}

const disabled = AnalyticsService.of({
  record: Effect.fn("AnalyticsService.record")(() => Effect.succeed(false)),
});

export const current = Effect.map(
  Effect.serviceOption(AnalyticsService),
  Option.getOrElse(() => disabled),
);
