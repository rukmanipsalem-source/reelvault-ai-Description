# ReelVault AI

A private saved-Reels organiser starter built with Next.js. It imports Instagram export ZIPs in the browser, extracts Instagram Reel/post URLs from files whose paths contain `saved` or `bookmark`, stores the library in browser localStorage, and provides manual categories, collections, search and JSON backup.

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add an OpenAI API key if you want AI organisation.
4. Run `npm run dev` and open http://localhost:3000.

Without an API key, the app still works and offers basic keyword-based local categorisation. With an API key, the server route uses `gpt-4o-mini` to classify only the metadata supplied by the app. It does not fetch or watch Instagram videos.

## Import
In Instagram Accounts Center, request a download of your information. Choose JSON or HTML format and include saved information if the export options allow it. Upload the resulting ZIP in ReelVault. The parser searches saved/bookmark-named JSON or HTML files for Instagram Reel, post and TV URLs.

Instagram export structures can vary. If no links are found, inspect the ZIP structure and update the parser for the exact export format. A URL may refer to a post rather than a Reel.

## Important privacy and production notes
- Current version stores data in the browser's localStorage; it is not synchronised across devices and clearing browser data may remove it. Export a JSON backup.
- Do not expose your OpenAI key in client-side code. Keep it in `.env.local` locally and in your hosting provider's server environment variables.
- The AI can only classify supplied text and metadata. Instagram exports often contain links without video captions, transcripts or thumbnails. The app deliberately does not pretend it has watched videos.
- Before public deployment, add authenticated user accounts, server-side rate limits, upload size limits, durable database storage, CSRF protections and a privacy review. Do not deploy a shared instance with private user data without access controls.
- This starter does not connect to Instagram or scrape Instagram pages.
