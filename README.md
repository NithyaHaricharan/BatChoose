# CMX Bats custom bat builder

An interactive cricket bat configurator for the CMX Bats website. Customers choose willow grade, size, weight, profile, edges, spine, handle, grip, stickers, a name on the blade and finishing extras, see the bat update live, and finish with an itemised quote and an order request.

It is one self-contained file, `index.html`, with no build step and no dependencies apart from Google Fonts.

## Put it on your website

- **Upload it as a page:** copy `index.html` to your site, for example as `/bat-builder/index.html`.
- **Embed it in an existing page:**
  ```html
  <iframe src="/bat-builder/index.html" style="width:100%;height:1400px;border:0" title="CMX bat builder"></iframe>
  ```
- **GitHub Pages:** in the repository settings, turn on Pages from the `main` branch, and the tool is served at `https://nithyaharicharan.github.io/BatChoose/`.

## Change prices and options

Everything editable is in the settings object `C` at the top of the `<script>` in `index.html`:

- `shop`, `currency`, `orderEmail`, `leadTime`
- `willow`, `sizes`, `profile`, `handle`, `grip`, `sticker`, `knock`, `addons` with their prices (current prices are samples)
- `photos`: the side-on profile photos by sweet spot height (`midlow`, `mid`, `high`)

## Receiving orders in Google Sheets

Requests can land in a Google Sheet, one row per order, with a Status column to track each one.

1. Open the **CMX bat orders** sheet, then **Extensions > Apps Script**.
2. Paste in [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and click Save.
3. **Deploy > New deployment**, type **Web app**, Execute as **Me**, Who has access **Anyone**. Deploy and allow access.
4. Copy the Web app URL (it ends in `/exec`) into `formEndpoint` in `index.html`.

To get an email for every request as well, set `NOTIFY_EMAIL` in the script and deploy a new version.

`formEndpoint` also works with other form services that accept a JSON POST (Formspree, Getform). Left empty, the customer gets a summary to copy or email to `orderEmail`.
