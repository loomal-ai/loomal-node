# @loomal/sdk — deprecated

> [!WARNING]
> **Loomal is now [Mailgent](https://mailgent.dev).** This package is deprecated — please migrate to **[`@mailgent-dev/sdk`](https://www.npmjs.com/package/@mailgent-dev/sdk)**.

`@loomal/sdk` now ships as a **non-breaking compatibility shim**: existing code keeps working, but it defaults to `https://api.mailgent.dev` and accepts `MAILGENT_API_KEY` (falling back to `LOOMAL_API_KEY`), emitting a one-time deprecation notice. No new features will be added here.

## Migrate

```bash
npm uninstall @loomal/sdk && npm install @mailgent-dev/sdk
```

```ts
import { Mailgent } from "@mailgent-dev/sdk";
const client = new Mailgent({ apiKey: process.env.MAILGENT_API_KEY });
```

- Docs: <https://docs.mailgent.dev>
- Migration guide: <https://docs.mailgent.dev/migrate>

## License
MIT
