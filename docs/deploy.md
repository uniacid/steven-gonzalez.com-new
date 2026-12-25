# Deploying the site

The site is a static export. `npm run build` writes it to `out/`, and the
**Deploy** workflow (`.github/workflows/deploy.yml`) builds it on GitHub and
uploads that folder to the web host over FTP with TLS. Nobody needs the FTP
password on their own machine.

The workflow only runs when someone starts it by hand. Merging to `main` never
publishes anything.

## One-time setup

Create four settings in the GitHub repository under
**Settings > Secrets and variables > Actions**.

On the **Secrets** tab, as repository secrets:

| Name           | Value                         |
| -------------- | ----------------------------- |
| `FTP_USERNAME` | The FTP account's user name   |
| `FTP_PASSWORD` | The FTP account's password    |

On the **Variables** tab, as repository variables:

| Name             | Value                                                        |
| ---------------- | ------------------------------------------------------------ |
| `FTP_SERVER`     | The host name on the server's TLS certificate (see below)    |
| `FTP_REMOTE_DIR` | The web root as the FTP account sees it (see below)          |

The workflow stops at its first step, before building, if any of the four is
missing, and names the one to create.

### `FTP_SERVER`

The upload requires TLS and checks the server's certificate, so this must be
the name the certificate was issued for. The host presents a certificate for
`rs5-or.serverhostgroup.com`, not for the site's own FTP name, so use
`rs5-or.serverhostgroup.com`. With any other name the certificate check fails
and nothing is uploaded.

Enter the bare host name only: no `ftp://`, no path, no port.

### `FTP_REMOTE_DIR`

The folder the site is served from, written the way the FTP account sees it
when it logs in:

- for an account that lands in the hosting home folder: `public_html`
- for an account that is limited to the web root (recommended, below): `/`

The folder must already exist. The workflow changes into it before uploading
and stops if it is not there, so a typo cannot create a stray folder.

### Use a separate FTP account

Create an FTP account in the hosting control panel just for this workflow,
limited to the web root (`public_html`), and store that account's user name and
password in the two secrets. Do not use the main hosting login. A limited
account cannot reach anything outside the site's folder, and it can be deleted
or have its password changed without affecting anything else.

## Deploying

Do a dry run first, then the real upload.

1. Open the repository's **Actions** tab and choose **Deploy**.
2. Click **Run workflow**. Leave the branch on `main` and leave **Dry run**
   ticked, then run it.
3. Open the run and read the **Upload** step. It lists every file it would
   upload (`would upload: ...`). A dry run logs in to the server to compare,
   but changes nothing there.
4. If the list looks right, click **Run workflow** again with **Dry run**
   unticked.
5. After the upload the workflow requests <https://steven-gonzalez.com/> and
   fails unless it answers 200.

From a terminal with the GitHub CLI the same two runs are:

```sh
gh workflow run deploy.yml --ref main                    # dry run (the default)
gh workflow run deploy.yml --ref main -f dry_run=false   # real upload
```

The workflow builds whichever branch it is started from, so start it from
`main` unless you mean to publish something else. Two runs never overlap: a
second one waits for the first to finish.

## What it does and does not do

- It uploads every file in `out/`, including `.htaccess` and
  `api/send-email.php`, and overwrites the copies on the server.
- It never deletes anything on the server. Files that are no longer part of
  the build, such as script bundles from older builds, stay there until they
  are removed by hand.
- It never uploads `api/config.php` or any `.env` file. The contact form's
  `api/config.php` exists only on the server and is left alone. If either kind
  of file ever turns up in the build folder, the run fails before connecting.
- It does not run the test suite. It does run the build, and a failed build
  stops the run before anything is uploaded.
- The live check confirms the home page answers. It does not prove that every
  page is the new version.

## If a run fails

- **Missing repository secret or variable**: create the setting named in the
  message.
- **Certificate verification error in the Upload step**: `FTP_SERVER` is not
  the name on the server's certificate.
- **Login failed**: check the user name and password in the two secrets.
- **`cd` fails with "No such file or directory"**: `FTP_REMOTE_DIR` does not
  match what the FTP account sees.
- **The live check fails**: the upload finished but the home page did not
  answer 200. Check the site, and that `FTP_REMOTE_DIR` is the folder the site
  is actually served from.

A failed upload can leave the site partly updated. Running the workflow again
uploads everything again.
