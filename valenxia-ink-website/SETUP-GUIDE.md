# Valenxia.ink website: setup guide

Total cost: ₱0 a month. The only optional cost is your own domain name (around $10–15 a year).

You need three free accounts:
- **GitHub**: stores the website files.
- **Cloudflare**: puts the site online.
- **Pages CMS**: the editor where you add photos and change text. You log in with your GitHub account.

---

## Step 1: Put the files on GitHub (10 minutes)

1. Create an account at github.com.
2. Click **New repository**. Name it `valencia.ink` and click **Create repository**.
3. Click **uploading an existing file**.
4. Unzip `valenxia-ink-website.zip` on your computer. Drag everything inside the folder into the upload page.
5. Click **Commit changes**.

> Important: the folder has a hidden file called `.pages.yml`, and the editor needs it. On a Mac, press **Cmd + Shift + .** in Finder to show hidden files before you drag them in. If it's missing after upload, click **Add file → Create new file**, name it `.pages.yml`, and paste in its contents.

## Step 2: Put the site online with Cloudflare (10 minutes)

1. Create an account at dash.cloudflare.com.
2. Go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Connect your GitHub account and pick the `valencia.ink` repository.
4. Use these build settings:
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: `/`
5. Click **Save and Deploy**. Your site is now live at something like `valenxia-ink.pages.dev`.

From now on, every change you save goes live in about a minute.

## Step 3: Add your photos and info (the part you'll do often)

1. Go to **app.pagescms.org** and sign in with GitHub.
2. Open the `valencia.ink` repository.
3. In the left menu you'll see:
   - **Portfolio (tattoo photos)**: add a tattoo with a title, style, placement, fresh photo and optional healed photo. Turn on "Show big at the top" for your best piece; it also becomes the big background image on the home page.
   - **Flash designs**: add designs and switch them between Available and Claimed.
   - **Studio info, prices and FAQ**: everything else, including your about text, photo, address, hours, prices, deposit, FAQ, aftercare, and booking open/closed.
4. Click **Save**. Done.

**First thing to do:** delete the 8 grey "SAMPLE PHOTO" tattoos and the 4 sample flash designs, and add real photos.

Photo tips for realism:
- Shoot in daylight near a window, not under a yellow bulb.
- Keep the tattoo filling most of the frame, and use the same angle for the fresh and healed photos.
- Keep each photo under about 1 MB (most phones' "High efficiency" or "Medium" setting is fine).

## Step 4: Make the booking form send to your email (5 minutes)

Without this step, the form still works: it opens the client's email app with everything filled in. For a smoother experience:

1. Create a free account at formspree.io and click **New form**.
2. Copy the form link. It looks like `https://formspree.io/f/abcdwxyz`.
3. In Pages CMS, open **Studio info** and paste it into **Formspree form link**. Save.

Requests now land in your inbox. Clients send reference photos through Instagram or Messenger, which the form tells them to do.

## Step 5: Fill in the important info

In **Studio info**, replace every placeholder:
- Address, phone, email and opening hours
- Instagram, Facebook and Messenger links. Your Messenger link is `https://m.me/` followed by your page's username.
- Viber or WhatsApp number in the format `639171234567`. A chat button appears automatically.
- **Google Maps embed link**: on Google Maps, find your studio and tap **Share → Embed a map**, then copy only the link inside `src="..."`.
- Add your city to the tagline (for example, "...realism tattoos in Baliwag, Bulacan") so Google can match you to local searches.

## Optional: your own domain name

Buy a domain such as `valenxia.ink` (Cloudflare sells them at cost). Then go to your Pages project → **Custom domains** → **Set up a custom domain**.

## Optional: get found on Google

- Create a free **Google Business Profile** for the studio and put your website link on it.
- Put the website link in your Instagram and Facebook bio.

---

## What's on the site

- Portfolio with style filters, a full-screen viewer (swipe on phones), and a Fresh / Healed toggle
- Booking request form with an 18+ confirmation and spam protection
- "Books open / closed" status you switch in one click
- Flash designs with Available / Claimed tags and a "Claim this design" button that fills in the form
- Pricing and deposit policy
- Aftercare guide clients can print or save as PDF
- FAQ, hours, map, and floating Messenger / Viber / Instagram chat buttons
- Works on phones, and is set up so Google understands it's a tattoo studio

## File map (you don't need to touch these)

- `index.html`, `css/`, `js/`: the website design
- `content/`: your text, prices and photo lists (edited through Pages CMS)
- `uploads/`: your photos
- `.pages.yml`: tells Pages CMS what can be edited
