# Clipboard CLI

Clipboard CLI keeps clipboards in sync across computers on the same local network. It is built for fast sharing without cloud accounts, while also preserving a searchable history of what you copy. The goal is to make text, images, files, and rich clipboard formats travel between devices as easily as AirDrop.

## What It Does

- Syncs clipboard changes between LAN devices.
- Stores a local history of clipboard items.
- Supports all clipboard formats, not just plain text.
- Shares files directly between devices with an AirDrop-style flow.

## Why It Exists

Copy-paste across computers usually means emailing yourself or using a cloud service. This tool focuses on local, private transfers while keeping a record so nothing gets lost.

## Usage

After installation, run the CLI with:

```
$ clipboard
```

## Development

- Node.js 16+ required.
- Install: `npm install`.
- Watch mode: `npm run dev`.
- Build: `npm run build`.
- Tests/lint: `npm test`.

## License

MIT
