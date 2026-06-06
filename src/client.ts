import { HttpClient } from "./http"
import { IdentityResource } from "./resources/identity"
import { MailResource } from "./resources/mail"
import { VaultResource } from "./resources/vault"
import { LogsResource } from "./resources/logs"
import { DidResource } from "./resources/did"
import { CalendarResource } from "./resources/calendar"
import { PaymentsResource } from "./resources/payments"
import type { LoomalConfig } from "./types"

const DEFAULT_BASE_URL = "https://api.mailgent.dev"

let deprecationWarned = false

export class Loomal {
  readonly identity: IdentityResource
  readonly mail: MailResource
  readonly vault: VaultResource
  readonly logs: LogsResource
  readonly did: DidResource
  readonly calendar: CalendarResource
  readonly payments: PaymentsResource

  constructor(config: LoomalConfig) {
    if (!deprecationWarned) {
      deprecationWarned = true
      console.warn(
        "[@loomal/sdk] is deprecated and will stop receiving updates. Migrate to @mailgent-dev/sdk (https://docs.mailgent.dev/migrate). Your identity+buyer calls now default to api.mailgent.dev.",
      )
    }

    const apiKey =
      config.apiKey || process.env.MAILGENT_API_KEY || process.env.LOOMAL_API_KEY
    if (!apiKey) {
      throw new Error("Loomal API key is required. Pass { apiKey: 'loid-...' } or set MAILGENT_API_KEY (or legacy LOOMAL_API_KEY) env var.")
    }

    const http = new HttpClient(config.baseUrl || DEFAULT_BASE_URL, apiKey)

    this.identity = new IdentityResource(http)
    this.mail = new MailResource(http)
    this.vault = new VaultResource(http)
    this.logs = new LogsResource(http)
    this.did = new DidResource(http)
    this.calendar = new CalendarResource(http)
    this.payments = new PaymentsResource(http)
  }
}
