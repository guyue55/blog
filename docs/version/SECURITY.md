# Security Policy

## Supported Versions

This is a personal static site project. Security fixes are applied to the current main branch.

| Version | Supported |
| --- | --- |
| main | Yes |
| older generated archives | No |

## Reporting a Vulnerability

Please report security issues privately when possible. Include:

```txt
affected file or route
steps to reproduce
expected behavior
actual behavior
potential impact
suggested fix, if available
```

Do not publish exploit details in a public issue before the maintainer has had a reasonable chance to respond.

## Scope

Relevant security concerns include:

```txt
unsafe browser APIs
unescaped user-provided content
dependency vulnerabilities
leaked credentials
deployment misconfiguration
broken CSP/security headers if added later
```

## Secrets

Do not commit API keys, tokens, private environment files, or personal credentials.
Use `.env.example` as a template only.
