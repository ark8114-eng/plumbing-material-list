# Plumbing Material List - Android APK package
App created by ADEPU RAVIKUMAR 9177257431 using Claude.

## What you need
- A free GitHub account (https://github.com/signup)
- A computer (easiest) or a phone browser in "Desktop site" mode
- No Android Studio, no coding

## Step by step
1. Unzip this package. You will see: package.json, capacitor.config.json, www, scripts, .gitignore and a hidden folder called .github
2. Go to https://github.com and sign in.
3. Click "+" (top right) > "New repository". Name it plumbing-material-list. Choose Private or Public. Leave "Add a README" OFF. Click "Create repository".
4. On the new repository page click "uploading an existing file".
5. Drag ALL the items from the unzipped folder into the page (including the .github folder). Wait until every file has finished uploading. Click "Commit changes".
6. Check that the repository shows the .github folder. If it is missing (hidden folders are sometimes skipped):
   - Click "Add file" > "Create new file".
   - In the name box type exactly: .github/workflows/build-apk.yml
   - Open the build-apk.yml file from the package, copy all its text, paste it in, click "Commit changes".
7. Click the "Actions" tab. If asked, click "I understand my workflows, go ahead and enable them".
8. Open "Build Android APK" on the left, click "Run workflow" > "Run workflow". (It also starts by itself after each commit.)
9. Wait 5 to 10 minutes until the run shows a green tick. If it shows a red cross, open it and read the error, or send me a screenshot.
10. Click the finished run. At the bottom, under "Artifacts", click "Plumbing-Material-List-APK" to download a zip. Unzip it to get app-debug.apk.
11. Send app-debug.apk to your phone (USB cable, WhatsApp to yourself, Google Drive or email).
12. On the phone, tap the APK file. If Android blocks it, tap "Settings" and allow "Install unknown apps" for the app you opened it from (Files, Chrome, WhatsApp...). Go back and tap "Install".
13. If Play Protect warns about an unknown app, tap "More details" > "Install anyway". This is normal for apps not from the Play Store.
14. Open "Plumbing Material List" from your app drawer.

## Using the app
- Fill quantities, use "Edit items" to rename or add items and sizes, "Save project" to store the list.
- "PDF report" and "Excel": the phone's share sheet opens. Choose "Save to Files / Drive", WhatsApp, Gmail or print.
- Saved projects live inside the app. Uninstalling the app deletes them, so use "Backup" first and keep that file.

## Changing the app later
Edit www/index.html on GitHub (pencil icon), commit, and the APK is rebuilt automatically.

## Notes
- This is a debug APK. It installs on any Android phone (Android 6 or newer) and works offline.
- A Play Store release needs a signed release build and a Google Play developer account. Ask Claude if you want that.
