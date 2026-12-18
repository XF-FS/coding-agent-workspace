# Desktop privacy and diagnostics

The desktop app and its bundled server keep diagnostics on the machine. They do not upload product usage, agent feedback, traces, metrics, or logs to T3 or to a custom receiver. Previously saved receiver addresses, automatic feedback preferences, and telemetry environment variables cannot enable uploads.

You can enable [T3 Connect](./remote-access.md#t3-connect-recommended) in **Settings → Sharing & access**. The relay receives the account and environment identifiers, machine label, platform, server version, public key and tunnel configuration. A linked desktop reconnects to its configured relay when it restarts. Turn off T3 Connect on the host to disconnect it.

Remote sessions travel through a Cloudflare tunnel. Desktop hosts keep agent activity publishing and offline webhook storage off. Direct LAN or SSH connections and requests to your chosen model provider still use the network.

Local logs and resource diagnostics are available for troubleshooting. A separately started standalone web server can export diagnostics to an operator-configured OpenTelemetry receiver.
