# Threat model and reporting

Protect browser-local progress, server resources and the integrity of displayed results. A visitor can tamper with local storage and self-award checks. Do not use these records for credentials. Site data removal loses local progress.

- There is no learner JavaScript, HTML, markdown compiler, external runner or cross-window messaging. React escapes input. Numeric controls are validated before execution. Bound simulations and timers stay local. Live prefixes are a five-value allowlist checked again at the read-only route. Only synthetic records are returned. The instrumented server delay is fixed. No credentials or tracking are required.
- Production response headers restrict framing, destinations, base URLs, objects, referrers and MIME sniffing. Inline script and style allowances support framework bootstrapping and dynamic styles. This CSP cannot prevent every injection. Development also allows eval for tooling. Never expose the development server publicly.
- Remaining risks include malicious dependencies, abusive traffic and same-origin storage tampering. Review lock changes, enforce host quotas on public routes, review host request logging and add nonce-based CSP before accepting rich user input. No independent security certification.
- Report privately through GitHub Security Advisories if enabled or directly to the maintainer via a private channel. Include version, impact and minimal reproduction. Omit secrets and personal data. Avoid posting unresolved vulnerabilities publicly. Enable private reporting before launch.
