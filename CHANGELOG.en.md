# Changelog

## 0.10.4

- Pausing or deleting an unrelated tunnel keeps the active backup in place. The panel checks for external route and policy changes before restoring the primary. `S99awg3 save` blocks persistence of temporary routes.
- The updater distinguishes interrupted downloads from interrupted installations. A progress write failure no longer prevents a rollback attempt. If the restored panel fails to start, the updater separately attempts to start the watchdog.
- Settings show new releases even after a successful update. Download errors include a reason and allow a retry.
- Opening another tunnel resets the PingCheck form. The panel lists the latest 50 backups per profile. Fixed the Russian key replacement label and long tunnel names on mobile.
- Import validates the endpoint, port and MTU before profile replacement. An import while stopped can no longer reuse a deleted profile's reserved index.

The update format and VPN binaries are unchanged. To upgrade from 0.10.3, use **Settings → Application update → Check for updates → Update**. If a backup is active, wait for the primary to recover first. The 0.10.3 panel restores the original routes before downloading.

## 0.10.3

- PingCheck now offers a TCP connection to port 443. Use this mode when websites load through the tunnel but the target drops ICMP echo requests.

## 0.10.2

- The panel loads the tunnel list immediately and updates diagnostics in the background. Counters show a dash until their values arrive.
- Tunnel cards show a recent VPN handshake. A failed PingCheck or a firmware link-down report appears separately when it conflicts with a recent peer response.

## 0.10.1

- Backup selection now checks the Netcraze interface and VPN engine alongside PingCheck. A down primary can switch even after its PingCheck entry disappears. Temporary loss of observations preserves an active backup.
- Tunnel cards show when backup routing is in use. Diagnostics show PingCheck and firmware interface state separately.

## 0.10.0

- Per-tunnel backup selection. IP/domain lists remain in Netcraze; no duplicate lists in the panel.
- A background worker checks every 10 seconds, redirects firmware routing on primary PingCheck `fail` only to a running backup with `pass`, and returns after 30 seconds of stable primary availability.
- Supports interface-directed IPv4 routes, DNS object-group routes, and explicit ordered policy memberships. Arbitrary routing and implicit global-priority selection are not automatically replaced.
- Durable routing recovery journal, readback verification, backup cycle rejection, and protection against saving temporary firmware routes through the panel.
- Validated with simulated firmware. Real NC-1012 outage/failback testing is still required before use for critical traffic.

## 0.9.1

HTTP and HTTPS now share the panel port (8088). Removed the separate HTTP listener. Protocol detection is per connection; authentication and session isolation are retained.

## 0.9.0

Concurrent HTTP (8089) and HTTPS (8088) panel access. Shared settings and password with transport-specific sessions. Existing installations gain HTTP access on update.

## 0.8.1

Fixed router import of profiles containing a DNS hostname, URL or empty value: unused DNS is discarded before IP validation, retaining firmware DNS settings. Address and AllowedIPs errors now identify the field.

[Русский](CHANGELOG.md) | **English**

## 0.8.0

GitHub release checking and updates from panel settings. Detached worker, SHA256/archive verification, backup, startup health check and rollback on failure. Keys and settings are retained; VPN binaries are not replaced and binary changes require manual updating. Bootstrap this version with the existing installer.

## 0.7.0

Minimal overview, Tunnels tab with per-tunnel settings, separate log. Multiple concurrent VPNs with independent start/pause/delete and scoped key/PingCheck controls. Startup and repair respect pause; duplicate client keys are rejected. Deletion saves a backup and reserves the old index. Physical hardware validation remains pending.

## 0.6.0

PingCheck-based connection status, state-aware buttons, independent autostart disable and persistent tunnel display names. Removed two overview captions. Uninstall now explicitly stops VPN. Firmware interface type is unchanged.

## 0.5.0

Panel PingCheck controls: IPv4 target, intervals and thresholds, enable/disable, explicit full-router configuration save. Isolated profiles, import locking, assignment rollback on failure, RU/EN. 12 simulated-firmware tests; actual outage failover remains untested.

## 0.4.1

Fixed panel startup on Entware without nohup. A shell trap ignores SIGHUP before exec Python; credentials, TLS certificate and VPN are unchanged. Added Linux startup/idempotency/SIGHUP/stop regression coverage.

## 0.4.0

An optional [web panel runs on the router](docs/WEB.en.md): import files/keys, control VPN, view status and restore backups in a browser.

Separate HTTPS service, password login, configured LAN subnet, RU/EN. 14 HTTPS/API tests and mocked-router browser checks passed. Physical NC-1012 installation and resource measurements remain pending.

## 0.3.0

You can import `.vpn` or a key in `.txt` **directly on the router**, then rotate profiles by uploading to its inbox. See [router import and update](docs/ROUTER-IMPORT.en.md).

Existing interface priority is preserved at startup. Import validates, backs up, and attempts rollback on apply errors. Added a script-only updater. Mocked-router tests passed; physical router validation pending.

## 0.2.0 — Amnezia profile converter

- Offline .vpn/vpn:// to router.conf conversion, with RU/EN GUI and CLI.
- Extracts embedded AWG profiles from Qt qCompress/Base64URL exports without contacting servers.
- Explicit IPv6 removal, validation, bounded decompression, and no output overwrites.
- Subscription/API and administrative exports without client profiles produce an actionable error.
- Standalone converter ZIP and updated RU/EN instructions. VPN engine and router service are unchanged.

## 0.1.1 — bilingual documentation

- Complete Russian and English documentation with language links.
- English guides included in the installation archive.
- Runtime scripts and VPN binaries are unchanged from 0.1.0; no router update is needed just for the translation.

## 0.1.0 — first public userspace release

- ARM64 amneziawg-go replaces the incompatible kernel module.
- S4 race during TUN reads fixed and covered by regression tests.
- Reworked installer, parser, service, and optional watchdog.
- Startup does not create a default route, so selected-IP routing does not turn into a full tunnel after a restart.
- NDMS error[code] messages are detected even with exit code 0.
- HeaderProtectionKey is hidden in status.
- Instructions cover SSH port 22, separate PC/router profiles, Ping Check, and policies.
- Actual VPN-outage failover is explicitly marked as untested.
