# Offline and sync

**Status:** agreed with the owner, 2026-12-01.

## The idea: an outbox
Every change is saved on the device first (local SQLite) and also put in an **outbox**, like unsent messages. Each change gets a **UUID created on the device**. The `sync/` part then:
- **Push:** sends the outbox to `POST /api/sync/push` in batches (up to 50). The server answers **per change**: `accepted`, `duplicate` (already received), `conflict`, `rejected`.
- **Pull:** asks `GET /api/sync/pull?since=N` for everything that changed in the user's departments since N. **N is a counter kept by the server**, never the device clock.

Sync only carries data of the departments the user belongs to (decision 0005).

```mermaid
sequenceDiagram
    participant S as Screen
    participant L as Local SQLite + outbox
    participant Y as sync/
    participant A as Rust API
    participant D as Supabase Postgres
    S->>L: save change (works offline)
    Y->>L: read outbox
    Y->>A: POST /api/sync/push (batch)
    A->>D: apply each change (checks department + version)
    A-->>Y: result per change
    Y->>L: remove accepted, mark rejected "À corriger"
    Y->>A: GET /api/sync/pull?since=N
    A-->>Y: changes since N + new N
    Y->>L: update local data
```

## What happens in each case

| # | Case | What Penka does |
|---|---|---|
| 1 | No internet | Changes wait in the outbox. Screen shows "En attente d'envoi (3)". Nothing is lost. |
| 2 | Connection drops mid-send (server saved it, device never got the answer) | Device retries with the **same UUID**; server answers `duplicate`. No double data. |
| 3 | Retrying | Waits 5 s, 30 s, 2 min, 10 min, then every 30 min; also retries when the connection returns or the app opens. Never gives up silently. |
| 4 | Server error (500) | Temporary: retry as in case 3. |
| 5 | Invalid data (400), e.g. "≥ 10" > "évalués" | No retry. Marked "À corriger" and shown to the user. |
| 6 | Login expired (401) | Session renewed quietly; if that fails, the user signs in again. The outbox is **kept**. Logging out with unsent changes shows a warning. |
| 7 | Two people edit the same record | **Latest change wins.** The overwritten value is saved in a history log, and the other person sees "Modifié par …". |
| 8 | Ticking lessons as done | Never conflicts: ticks add up. |
| 9 | Deleting | Record is marked deleted (not removed) so the deletion syncs too. |
| 10 | Wrong date on the device | No effect: ordering uses the server counter. |
| 11 | App or tab closed mid-sync | Outbox is stored; sync resumes on next open. |
| 12 | Old app version after a server update | Server answers "Mise à jour nécessaire" instead of accepting unknown data. |
| 13 | **Séquence closed by the HOD** | Later edits to that séquence are `rejected` with "Période clôturée". The HOD can reopen it. |
| 14 | User removed from a department | Server refuses their changes for it; the device deletes that department's local data on next pull. |

## Decisions
- **Conflicts:** latest change wins + history log (chosen over "HOD always wins").
- **Closing a séquence:** yes. The HOD can close and reopen a séquence; closed séquences refuse edits. Keeps CE reports consistent.

## In the browser (PWA)
Same code and rules, plus:
- Local data lives in the browser (SQLite in the page). The `penka-app` image sends the COOP/COEP headers this needs.
- The service worker lets Penka open without internet.
- Sync runs only while Penka is open: on open, when the connection returns, and every few minutes. Closing with unsent changes asks "Quitter quand même ?".
- The browser may clear data: Penka sends changes within seconds when online, asks for persistent storage, and shows a badge when something is waiting.
- Several tabs: only one tab syncs at a time.
- Shared computer: logging out sends pending changes, then clears that person's local data.
- **To verify first:** if browser storage is not reliable, the PWA starts online-only, and offline comes with the native Android app.
