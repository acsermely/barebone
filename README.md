# Barebone

Barebone turns websites into real apps on Android, Mac and Linux. Any `https` site installs as it is. Add a few lines to your web app manifest and your site can use files, contacts, alarms, Bluetooth and more.

[Download](https://barebone.dev/download) · [Try an app](#try-one) · [Build with your agent](#build-with-your-coding-agent) · [Build by hand](#build-by-hand) · [What an app can use](#what-an-app-can-use) · [How it works](docs/how-it-works.md)

| Android | Mac | Linux |
|:---:|:---:|:---:|
| <img src="web/static/screenshots/calendar-phone.png" height="280" alt="The Calendar app on an Android phone"> | <img src="web/static/screenshots/calendar-mac.png" height="200" alt="The Calendar app on a Mac"> | <img src="web/static/screenshots/calendar-linux.png" height="200" alt="The Calendar app on Linux"> |

## Why

In 2007, Apple told developers how to write iPhone apps: [build a website](https://www.apple.com/newsroom/2007/06/11iPhone-to-Support-Third-Party-Web-2-0-Applications/). We think that first plan was right. The web could already do most of what a store does, and it is fast enough for most apps. What was missing is a way to decide which apps to trust with the device, and we left that to companies.

- **The decision is yours.** An app says what it wants and why. You say yes or no.
- **Apps don't belong to one platform.** An app is a website, so it can outlive the device it was written for.
- **Nobody has to approve your app.** Publish it when it is ready and update it whenever you like.

## Get Barebone

| | Needs | |
|---|---|---|
| **Android** | Android 11 or newer | [Download the APK](https://barebone.dev/download). It replaces your home screen; your other apps stay. No root. |
| **Mac** | macOS 14 or newer, Apple silicon | Run the command below, or [download the app](https://barebone.dev/download) |
| **Linux** | Ubuntu 24.04, Debian 13 or newer, or Arch, on a 64-bit PC | Run the command below, or [download a package](https://barebone.dev/download) |

```bash
curl -fsSL https://barebone.dev/install.sh | sh
```

Android has the most features. The Mac and Linux versions are younger, and the tables below show what works where.

## Try one

These are ordinary sites on ordinary hosting. The links install them if you have Barebone, and show you how to get it if you don't.

| App | What it does |
|---|---|
| [Fireball Duel](https://barebone.dev/i#src=https%3A%2F%2Fthree-tps.app.acsermely.hu%2F) | A 3D fireball duel between two phones over Bluetooth |
| [localchat](https://barebone.dev/i#src=https%3A%2F%2Flocalchat.app.acsermely.hu%2F) | Chat with nearby phones over Bluetooth, no internet needed |
| [Calendar](https://barebone.dev/i#src=https%3A%2F%2Fcalendar.app.acsermely.hu%2F) | See, add and change the events on your device |

There are more in the [Store](https://barebone.dev/i#src=https%3A%2F%2Fstore.app.acsermely.hu%2F), which is itself just a page of install links.

## Build with your coding agent

```bash
npx skills add barebone.dev
```

Then ask for the app you want.

## Build by hand

**1. Say what you need, and why,** in your web app manifest:

```json
{
  "name": "Wake up",
  "start_url": "./",
  "barebone": {
    "capabilities": [
      { "id": "alarms", "reason": "Ring when you ask" }
    ]
  }
}
```

**2. Call it.** Barebone adds `window.barebone` to your pages:

```js
await barebone.invoke('alarms.schedule', {
  triggerAt: new Date().setHours(27, 0), // 3 a.m. tomorrow
  title: 'Wake up',
  body: 'You said yes to this'
})
```

**3. Deploy it and share the link.** Put your address, URL-encoded, after `https://barebone.dev/i#src=`. Your next deploy is your next release.

In a normal browser, iPhone and Windows included, the site still opens without `window.barebone`, so check for it and offer a fallback.

The full guide is [Writing an app](docs/writing-apps.md).

## What an app can use

There are 81 capabilities with 254 methods. An app gets only the ones it declares and you allow. **Where** says which platforms have at least part of a capability.

Those marked \* are special access. On Android they are never part of the install question: you allow each one on a screen of its own, when the app first needs it or in Settings.

### People and messages

| Capability | What it lets an app do | Where |
|---|---|---|
| `contacts.read` | Read the address book | All |
| `contacts.write` | Add, change and delete contacts | All |
| `calendar.read` | Read calendars and events | All |
| `calendar.write` | Add, change and delete events | All |
| `android.sms.read` | Read text messages | Android |
| `android.sms.write` | Mark texts as read, delete them | Android |
| `android.sms.send` | Send SMS and MMS | Android |
| `android.calls.place` | Place a call, choosing the SIM | Android |
| `android.calls.control` | Answer, reject, hold and end calls | Android |
| `android.calls.block` | Read and change blocked numbers | Android |
| `android.calls.screen` | Screen incoming calls before they ring \* | Android |
| `android.calllog.read` | Read the call log | Android |
| `android.calllog.write` | Delete call log entries | Android |
| `android.telephony.ussd` | Send carrier codes such as `*100#` | Android |

### Files and media

| Capability | What it lets an app do | Where |
|---|---|---|
| `files.pick` | Pick files, folders, photos and videos | All |
| `files.read` | List, read and search files | All |
| `files.write` | Write, move, delete and share files | All |
| `files.all` | Use all your files, not just one folder | All |
| `media.read` | Browse the photos, videos and audio on the device | All |
| `share.receive` | Receive shares and "Open with" files | Android |
| `camera` | Camera, through `getUserMedia` | All |
| `microphone` | Microphone, through `getUserMedia` | All |
| `media.drm` | Play protected media | Android |
| `midi` | Web MIDI with sysex | Android |

### Alerts and background

| Capability | What it lets an app do | Where |
|---|---|---|
| `notifications.post` | Notifications with channels, actions and replies | All |
| `alarms` | Reminders that show a notification at a set time, even when the app is closed | All |
| `push` | Push messages through UnifiedPush, without Google services | Android |
| `background` | Run for up to 30 seconds when a trigger fires | Android |
| `foreground` | Keep running after you leave the app, with a notification | All |
| `media.session` | Lock screen, headset and media key controls | All |
| `widgets` | Cards on the home screen | Android |
| `android.tiles` | A Quick Settings tile | Android |
| `pip` | A picture-in-picture window | All |

### Devices and network

| Capability | What it lets an app do | Where |
|---|---|---|
| `ble.central` | Connect to Bluetooth LE devices | All |
| `ble.peripheral` | Act as a Bluetooth LE device | All |
| `android.bluetooth.serial` | Bluetooth Classic serial | Android |
| `nfc.read` | Read NFC tags | Android |
| `nfc.write` | Write and lock NFC tags | Android |
| `nfc.tech` | Send raw commands to NFC cards | Android |
| `nfc.hce` | Act as an NFC card | Android |
| `android.nfc.payment` | Answer payment terminals as a contactless card \* | Android |
| `usb` | Talk to USB devices | All |
| `net.local` | Find devices on your network and open TCP or UDP sockets to them | All |
| `net.sockets` | The same sockets, to servers on the internet | All |
| `wifi.scan` | See the Wi-Fi networks in range and the current one | All |
| `wifi.control` | Open the Wi-Fi settings and suggest networks | All |

### Location and sensors

| Capability | What it lets an app do | Where |
|---|---|---|
| `location` | Where the device is, also while the app runs in the background with a notification | All |
| `location.background` | Wake the app when you enter or leave an area \* | Android |
| `sensors` | Motion and environment sensors, daily steps | Android |
| `haptics` | Vibrate | Android |
| `torch` | The flashlight | Android |

### Sign-in and keys

| Capability | What it lets an app do | Where |
|---|---|---|
| `auth.session` | Sign in with a website in the browser | All |
| `passkeys` | Passkeys for the app's own website | Android |
| `keystore` | Keys that never leave the device, locked by fingerprint or face on Android if you want | All |
| `device.id` | An id for this device that only this app sees | All |
| `payments.request` | Web Payment Request | Android |
| `android.accounts.own` | The app's own accounts in system Settings | Android |
| `android.accounts.read` | See the other accounts on the phone \* | Android |

### System

| Capability | What it lets an app do | Where |
|---|---|---|
| `clipboard.read` | Paste after a tap | All |
| `clipboard.watch` | Watch the clipboard while open \* | All |
| `audio.control` | Volume, ringer mode and speaker choice | All |
| `speech.tts` | Read text aloud | All |
| `speech.recognize` | Speech to text | Android, Mac |
| `display` | Keep the screen on, lock the orientation, print | All |
| `dnd` | Turn Do Not Disturb on and off | Android |
| `system.stats` | Memory, battery, storage and heat | All |
| `wasm` | Run WebAssembly shipped in an app the Agent made | All |
| `android.intents.open` | Open links and share to other apps | Android |
| `android.intents.start` | Ask another app to do something | Android |
| `apps.launch` | Open another installed app | All |
| `apps.list` | See the installed apps \* | All |
| `apps.web` | See which of the websites it names are installed | All |
| `apps.develop` | Create and change apps the Agent made | All |
| `android.usage.read` | See how long you use each app \* | Android |

### Roles

| Capability | What it lets an app do | Where |
|---|---|---|
| `android.role.browser` | Be the phone's browser \* | Android |
| `android.role.assistant` | Be the phone's assistant \* | Android |
| `android.ime` | Be the phone's keyboard \* | Android |
| `android.wallpaper` | Be the live wallpaper \* | Android |
| `android.a11y` | Read other apps' screens and tap in them \* | Android |
| `android.notifications.listen` | Read and answer other apps' notifications \* | Android |
| `android.admin` | Lock the screen, never wipe it \* | Android |

Every method, with its arguments, return values, events and limits, is in the [bridge reference](android/app/src/main/assets/agent/skills/js-bridge.md). In code, `supports(id)` tells you whether the current platform has something.

## How you stay in control

- **Apps never hold the system's permissions.** Barebone does, and checks every call: does it come from the app's own address, did the app declare it, did you allow it?
- **Acting for you takes a tap.** On Android, sending a text or placing a call goes through only right after you tapped in the app. Otherwise Barebone asks first.
- **Apps are kept apart.** Each has its own cookies, storage and cache.
- **You can look back.** Barebone logs the native calls each app makes. The log stays on your device; on Android it goes back up to 30 days.
- **You can change your mind.** On Android, Settings takes back any permission. On Mac and Linux, open Permissions in the Barebone menu.

There are limits. Nobody reviews these apps, and a website can change its code after you install it: new permissions ask again, new code doesn't. Android also sees all web apps as one app, so Barebone itself keeps them apart. [How it works](docs/how-it-works.md) has the details and what Android doesn't allow.

## Work on Barebone

[Getting started](docs/GETTING_STARTED.md) covers building the Android app, and the [desktop README](desktop/README.md) the Mac and Linux one. `bun scripts/check.ts` runs the unit tests and every check; add `--device` to also test on a connected phone, which can wipe the debug app's data.

Barebone is [MIT licensed](LICENSE).
