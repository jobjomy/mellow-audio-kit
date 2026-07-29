# Audio Buddy

Build a modern, clean frontend for a LOCAL YouTube Audio Downloader & Audio Converter.

This is NOT a SaaS.

Do not include login, pricing, subscriptions, user accounts, dashboards, analytics, or cloud storage.

The UI should be lightweight, responsive, and optimized for bulk processing.

Tech Stack

- React

- TypeScript

- Vite

- TailwindCSS

- shadcn/ui

- Axios

Design Style

Simple

Minimal

Fast

Dark mode by default

Rounded cards

Modern upload area

Large buttons

Smooth animations

Pages

Only ONE page.

Layout

-------------------------------------------------

Top

Title

Audio Downloader & Converter

Small subtitle

Download from YouTube or convert local audio files.

-------------------------------------------------

Section 1

YouTube Downloader

Large textarea

Users can paste

one URL

multiple URLs

playlist URLs

(one per line)

Button

Download Audio

-------------------------------------------------

Section 2

Upload Audio

Large drag-and-drop upload zone.

Support selecting multiple files.

Display uploaded filenames.

-------------------------------------------------

Section 3

Conversion Settings

Dropdown

Output Format

MP3

WAV

FLAC

AAC

M4A

OGG

AIFF

Dropdown

Bitrate

128k

192k

256k

320k

-------------------------------------------------

Section 4

Processing Queue

Display every file

Filename

Status

Queued

Downloading

Converting

Completed

Failed

Progress bar

-------------------------------------------------

Bottom

Large primary button

Convert + Download

Behaviour

After conversion

If backend returns

single file

download it.

If backend returns ZIP

download ZIP automatically.

The user should not have to manually open another page.

UX

Disable buttons while processing.

Show loading indicators.

Display success toast.

Display error toast.

Show total file count.

Show completed count.

Show failed count.

Display estimated remaining files.

Do not overcomplicate the interface.

No waveform editor.

No audio player.

No trimming.

No merging.

No editing.

This application is purely for

Downloading

Uploading

Converting

Downloading converted files.

Keep the code modular.

Create reusable components.

Separate API functions.

Follow good React practices.

The application should communicate with the FastAPI backend.

Assume backend runs on

http://localhost:8000

Generate the complete frontend.

No placeholders.

No incomplete components.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f84c083c-afef-4737-a0b8-88092cf57588).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
