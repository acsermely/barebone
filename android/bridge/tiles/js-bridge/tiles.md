<!-- doc: calendar-alerts -->
- tiles (`android.tiles`): `request` asks Android to add a Quick Settings tile (one per app; Barebone has 3 in all, `in_use` when they are taken). Taps arrive as `android.tiles.clicked`; if the app is closed (or `open` is set) the tap opens it.
