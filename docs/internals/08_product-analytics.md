# Product analytics

The server has no product analytics sender, installation identifier generator, or background delivery queue. Legacy event producers receive a negative delivery acknowledgement. A feedback report requires affirmative delivery before it can be marked sent.

The desktop shell writes diagnostic logs and traces locally. Its bundled server ignores OTLP endpoints from the environment, bootstrap, and saved settings, and does not mount the browser trace forwarding route. Standalone web servers can still use an operator-configured OTLP receiver.

Desktop also disables the T3 Connect control plane and agent activity publishing, including recovery of an existing link. Direct environment authentication remains available. Desktop WebSocket connections omit analytics-only owner and device query parameters.
