# app/src/components/

Reusable pieces of interface. They know nothing about the API or the data: they get what they show through props.

| Folder      | What is inside                                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `ui/`       | The interface kit: `AppText`, `Button`, `Card`, `Badge`, `TextField`, `Tabs`, `Chips`, `Select`, `StatCard`… Import from `@/components/ui`. |
| `layout/`   | `AppShell` (navy sidebar on computers, top bar and menu on phones) and `Screen` (page title and scrolling body).                            |
| `charts/`   | Charts drawn with `react-native-svg`: bars, lines, heatmap. Colours: boys `#3A5FA8`, girls ochre `#B8860B`, total grey.                     |
| `charts/`   | Charts drawn with `react-native-svg`: grouped bars, lines, horizontal bars. Colours: boys `#3A5FA8`, girls ochre `#B8860B`, total grey.     |
| `feedback/` | `ToastProvider` (short messages) and `Sheet` (a panel for short forms).                                                                     |
| `icons/`    | Line icons: `<Icon name="home" />`. Add new drawings in `paths.tsx`.                                                                        |
| `brand/`    | The Penka logo.                                                                                                                             |

Rules: use `AppText` for all text (it sets the font), take colours and sizes from `@/theme`, keep each file under about 300 lines.
