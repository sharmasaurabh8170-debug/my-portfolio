# Security review and deployment notes

## Scope reviewed

This archive contains a client-side React + Vite portfolio. The inspected source has no server/API implementation, login endpoint, AI-chat endpoint, file-upload endpoint, or user-submitted form. The contact section only opens a `mailto:` link and copies the public email address.

## Findings

- No obvious hard-coded API keys, passwords, bearer tokens, private-key blocks, or common provider secret patterns were found in the scanned project text files.
- No `.git` directory or Git metadata is included in this ZIP. Git history and deleted historical secrets therefore could not be scanned. Run a history scanner against the original repository before publishing it.
- No upload handler exists. File-type verification and malicious-file rejection must be implemented on the server when an upload feature is introduced; checking filename extensions in the browser is not a security control.
- No authentication, AI chat, or general API routes exist. Server-side rate limiting cannot be safely implemented in this static frontend. Do not simulate it with React state or local storage; those controls are bypassable.
- No user-input form is currently present. Validate and normalize input on the server for any future form/API, and encode output for its destination context.

## Changes applied

Vercel response headers are configured in `vercel.json`:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- restrictive `Permissions-Policy`
- HSTS for HTTPS deployments

`.gitignore` now excludes environment files, private-key files, logs, build output, dependencies, and local tooling files.

## Required controls before adding backend features

1. **Rate limits:** enforce on the server/API gateway using a shared store (for example Redis), not in the browser. Use separate policies and keys:
   - Login: strict per-IP and per-account limits, progressive delay, generic failure responses, and abuse monitoring.
   - AI chat: per-user/IP request and token budgets, concurrency caps, maximum prompt size, and provider-cost limits.
   - Normal routes: a higher general per-IP limit with burst control. Exempt health checks only where justified.
   - Return HTTP `429` with a `Retry-After` header. Ensure proxy IP handling is configured correctly.
2. **Input validation:** validate request schemas server-side (types, lengths, allowed values, required fields); reject unexpected fields; normalize where appropriate; use parameterized database queries; escape output for HTML/JS/URL contexts.
3. **Secrets:** keep secrets in deployment environment variables or a secret manager. Never put secrets in `VITE_*` variables because Vite exposes them to browser code. Rotate any credential that has ever been committed.
4. **Production errors:** return generic client-facing errors with a correlation/request ID. Keep stack traces, debug logs, internal paths, and detailed exceptions only in access-controlled server logs. Disable debug mode in production.
5. **File uploads:** enforce size limits; inspect magic bytes/content rather than trusting extensions or client MIME types; allowlist formats; reject executable/script-like and malformed files; generate server-side filenames; store outside the web root or in isolated object storage; scan with antivirus/CDR where appropriate; serve with safe content-disposition and `nosniff` headers.
6. **Git history:** run Gitleaks or TruffleHog against the full original repository history. If a secret is found, revoke/rotate it first, then clean history if needed. Removing a secret from the latest commit is not sufficient.

## Suggested verification commands

```bash
# Dependency advisory review
npm audit

# Secret scan of working tree and full history (run from the original Git repository)
gitleaks detect --source . --redact --verbose

# Verify history is available before relying on a history scan
git rev-parse --is-inside-work-tree
git log --all --oneline
```

This is a source-level review, not a penetration test or a guarantee that the deployment is secure. Re-run checks after adding server-side features and before each production release.
