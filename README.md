# Bench Meter

**Measure. Train. Progress.**

A mobile-first, local-first bench press training companion. Follow a 12-week, two-session-per-week program, log actual sets and effort, and track progress toward your strength goal.

## Getting started

Open your deployed Bench Meter website. On iPhone, use Safari → Share → Add to Home Screen. On Android, use Chrome → Install app. Desktop browsers can use the website directly.

Enter your current raw 1RM and goal, choose Basic or Visual appearance, and follow your next prescribed workout.

## Features

- Four training phases and adaptive projected loads
- RPE-based logging and five-area discomfort tracking
- Optional board press and Sling Shot variations
- Progress, history, JSON backups and CSV exports
- Offline PWA support after successful installation

Training data stays in your browser; there is no cloud sync. Export JSON backups regularly. Use safeties and a spotter; stop aggravating movements. This is a training aid, not medical advice.

## Documentation

- [User guide and RPE reference](docs/user-guide.md)
- [Architecture and development](docs/development.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
- [Security](SECURITY.md)

## Local development

No build step or runtime dependencies are required.

```sh
python -m http.server 8000
```

Open http://localhost:8000. Run `node --test tests/*.test.cjs` with Node.js 22 or newer for automated checks. Deploy the repository root to an HTTPS static host.

## License

No explicit license has been selected. Public visibility does not itself grant permission to redistribute or modify the software.
