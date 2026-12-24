# Phase 1 Security Baseline

- Authentication must be enforced before any project data endpoint is enabled.
- Session cookies must be HttpOnly, Secure in production, SameSite=Lax or stricter, and rotated after authentication.
- Passwords, if password authentication is selected, must be hashed using a modern password hashing algorithm; never use plain SHA-256.
- Login and registration endpoints require rate limiting and generic error messages.
- Authorization is checked on the server for every resource read and write.
- State-changing browser requests require CSRF protection appropriate to the chosen session architecture.
- Secrets are injected through deployment secret management; `.env.example` contains placeholders only.
- Uploads require size/type limits, content inspection, private object storage, and short-lived signed URLs.
- Logs must redact credentials, cookies, bearer tokens, and provider keys.
- Dependencies and CI checks must run before merging to main.

No security certification or penetration test is claimed by this document.
