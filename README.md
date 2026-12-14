# X Userscripts

Two independent Tampermonkey scripts for x.com and twitter.com.

## Installation

With [Tampermonkey](https://www.tampermonkey.net/) enabled, choose either link below and confirm **Install** in Tampermonkey. You can install both scripts. Reload X when you're done.

- **[Install Hide promoted posts](https://raw.githubusercontent.com/jonasjancarik/x-userscripts/main/hide-x-ads.user.js)** — Hides posts with a link whose ID ends in `-promoted`. [View source](hide-x-ads.user.js)
- **[Install Hide muted posts](https://raw.githubusercontent.com/jonasjancarik/x-userscripts/main/hide-muted-posts.user.js)** — Removes the English “This Post is from an account you muted.” notice and its “View” button. It leaves your account settings unchanged. [View source](hide-muted-posts.user.js)

If your browser shows the code, choose **Create a new script** in Tampermonkey, replace the template with the code, and save.

## Updates

With automatic updates enabled, Tampermonkey periodically checks GitHub for a higher `@version` and downloads the new script from `main`. If you installed a copy before version 1.0.1 of the ad filter or 0.7.1 of the muted-post filter, use the install link above once to enable GitHub updates.
