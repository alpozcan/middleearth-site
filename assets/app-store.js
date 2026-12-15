// The one place that knows the App Store provider token (App Store Connect > Analytics > Campaigns).
// Every App Store link in the HTML carries data-ct="site-<lang>-<slot>"; this adds pt=<token> to it so
// web -> install conversions show up per campaign in App Store Connect. No cookies, no requests.
const APP_STORE = {
  id: "6759880971",
  providerToken: "PT_PLACEHOLDER",
};

(() => {
  const pt = APP_STORE.providerToken;
  if (!pt || pt === "PT_PLACEHOLDER") return; // links keep their ct-only href until the token is filled in
  for (const link of document.querySelectorAll("a[data-ct]")) {
    const url = new URL(`https://apps.apple.com/app/id${APP_STORE.id}`);
    url.searchParams.set("pt", pt);
    url.searchParams.set("ct", link.dataset.ct);
    link.href = url.toString();
  }
})();
