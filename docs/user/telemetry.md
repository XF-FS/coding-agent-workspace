# Desktop privacy and diagnostics

The desktop app and its bundled server keep diagnostics on the machine. They do not upload product usage, agent feedback, traces, metrics, or logs to T3 or to a custom receiver. Previously saved receiver addresses, automatic feedback preferences, and telemetry environment variables cannot enable uploads.

Desktop also disables T3 Connect and its agent activity notifications. A previously linked desktop host does not reconnect to its relay. Direct LAN or SSH connections and requests to your chosen model provider still use the network.

Local logs and resource diagnostics are available for troubleshooting. A separately started standalone web server can export diagnostics to an operator-configured OpenTelemetry receiver.
