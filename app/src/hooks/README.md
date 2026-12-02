# app/src/hooks/

Shared hooks used by many screens.

| Hook                          | What it does                                                                        |
| ----------------------------- | ----------------------------------------------------------------------------------- |
| `useBreakpoint`               | Phone, tablet or desktop layout                                                     |
| `useQuery(key, fetcher)`      | Loads data: `{ data, loading, error, reload }`. Keeps a small cache by key          |
| `useMutation(fn, invalidate)` | Saves something, then reloads every query whose key starts with one of `invalidate` |

Hooks that load or save one feature's data live in that feature (`src/features/<name>/hooks/`) and use these two.
Screens call hooks, never the API directly. Later the offline store plugs in under the feature hooks.
