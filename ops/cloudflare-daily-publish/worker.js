// navez.tech daily publish: a Cloudflare Worker with a Cron Trigger that rebuilds the
// Cloudflare Pages site every morning, so future-dated articles go live on their date.
//
// Setup (Cloudflare dashboard):
//   1. Workers & Pages → Create → Worker → name it "navez-daily-publish" → Deploy → Edit code →
//      paste this file → Deploy.
//   2. Worker → Settings → Variables and Secrets → Add → type "Secret",
//      name DEPLOY_HOOK_URL, value = the Pages deploy hook URL (same one as GitHub's CF_DEPLOY_HOOK).
//   3. Worker → Settings → Trigger events → Add → Cron Triggers → "17 22 * * *" (UTC = 05:17 WIB).
//   4. Test: in the code editor use the "Schedule" (scheduled event) test, or wait for the cron;
//      Worker → Logs shows "deploy hook responded 200", and Pages → Deployments shows a new build.

export default {
  // Runs on the Cron Trigger.
  async scheduled(event, env, ctx) {
    ctx.waitUntil(triggerRebuild(env, `cron ${event.cron}`));
  },

  // The worker's public URL does nothing useful (no manual trigger from the internet).
  async fetch() {
    return new Response("navez.tech daily publish worker\n", { status: 200 });
  },
};

async function triggerRebuild(env, reason) {
  if (!env.DEPLOY_HOOK_URL) {
    throw new Error("DEPLOY_HOOK_URL secret is not set");
  }
  const res = await fetch(env.DEPLOY_HOOK_URL, { method: "POST" });
  console.log(`${reason}: deploy hook responded ${res.status}`);
  if (!res.ok) {
    // Throwing marks the cron run as failed in Cloudflare's logs.
    throw new Error(`Deploy hook failed with HTTP ${res.status}`);
  }
}
