# Support

This is a personal blog project. Support is handled through GitHub Issues.

## Before Opening an Issue

Please check:

```bash
npm install
npm run ci
```

Also review:

```txt
README.md
docs/COMMAND_REFERENCE.md
docs/THEME_DEVELOPMENT.md
DEPLOYMENT.md
```

## Useful Context

When reporting a problem, include:

```txt
operating system
Node.js version
npm version
command that failed
full error output
whether the problem occurs in dev, build, or preview
```

## Common Local Fix

If `package-lock.json` is missing, run:

```bash
npm install
```

Then commit the generated lockfile.
