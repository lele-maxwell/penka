# 0003 – Ship Penka as a PWA first

**Status:** accepted
**Date:** 2026-12-01

## Context
Teachers and the HOD will use Penka on phones and on computers, whichever they prefer. We want one version to build, test and deploy.

## What a PWA is
A **Progressive Web App** is a website that can be installed like an app. web.dev defines PWAs as "web apps built and enhanced with modern APIs to deliver enhanced capabilities, reliability, and installability".

It works on **computers and phones**. It is not "web only".

Pieces that make our website a PWA:
- **Web app manifest:** a small file with the name, icon and colours (navy `#172440`). It tells the browser Penka can be installed.
- **Service worker:** a small script that saves the app's files on the device, so Penka opens without internet and updates quietly.
- **HTTPS:** required by browsers; our web host provides it.
- **Install button:** the browser offers "Installer Penka"; we can also show our own button.

## How it reaches a teacher
1. We write the code once, in `app/` (Expo).
2. Expo turns that code into a website, which we put online.
3. The teacher opens the address on a phone or a computer.
4. The browser offers to install it; a Penka icon appears on the home screen or desktop.
5. From then on, the teacher taps the icon. Penka opens full screen, even with no internet.

```mermaid
flowchart TD
    Code["app/ code<br/>written once (Expo)"] --> Web["Website + PWA<br/>NOW"]
    Code -.-> Android["Native Android app<br/>LATER, only if needed"]
    Web --> Phone["Phone<br/>Add to home screen"]
    Web --> Computer["Computer<br/>Install in Chrome / Edge"]
    Android -.-> Store["Play Store or APK"]
```

## Decision
- Penka ships **first as a PWA**, for phones and computers.
- A native Android app (built from the same code with Expo EAS) comes **later, only if needed**.

## PWA compared with a native Android app

| | PWA | Native Android app |
|---|---|---|
| Installed from | The browser | Play Store or APK file |
| Updates | Instant, on next open | Through the store (or Expo updates) |
| Works offline | Yes | Yes |
| Sync while closed | No: only while open | Yes, in the background |
| Local data | Browser may clear it (private mode, "clear history", full disk) | Kept by the phone |
| iPhone | Works, fewer features | Not planned |

## When we would add the native Android app
- Teachers lose unsent changes because the browser cleared data, or
- Teachers need sync while the app is closed, or
- The school asks for a Play Store app.

## Consequences
- One version to test and deploy at first.
- The `penka-app` Docker image (decision 0004) must serve HTTPS, the manifest and the service worker, plus two headers (COOP/COEP) needed for offline storage in the browser.
- See `../offline-sync.md` for how sync behaves in a PWA.
