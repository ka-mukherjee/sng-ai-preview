# Shaw & Goswami AI (`sng.ai` / `shawandgoswami.com` / `shawandgoswami.in`)

Minimalist AI-product-first web platform for **Shaw & Goswami AI** (`sandgai`), presenting four standalone AI platforms, the 5-stage enterprise transformation pillar, client deployments, and an executive briefing builder.

## Product Destinations (Hub → Spoke Routing)

| Platform | Dedicated Domain | Primary Focus |
| :--- | :--- | :--- |
| **Cyber Defense** | `cyber.sng-ai.com` | Investigate unusual network activity and coordinate incident response. |
| **Legal Intelligence** | `legal.sng-ai.com` | Review contracts, identify clause-level risks, and verify supporting citations across jurisdictions. |
| **Critical Infrastructure** | `infra.sng-ai.com` | Investigate abnormal pipeline, asset, and field-sensor readings across physical and digital operations. |
| **Nexus Core** | `nexus.sng-ai.com` | Custom LLM context engineering, private model routing, enterprise data lakehouse, and ERP/CRM workflows. |

---

## Official Vercel Handover & Multi-Domain Setup (`sandgai`)

### 1. How Login Works on the New Company Vercel Account
* **Account:** `sandgai` (`vercel.com/sandgaidev-5731`, Default Scope: `shawandgoswami`)
* **Primary Email:** `sandgaidev@gmail.com`
* **No Password Required:** Vercel is passwordless. Sign in using **Email OTP** (6-digit code sent to `sandgaidev@gmail.com`), **Continue with Google** (`sandgaidev@gmail.com`), or **Continue with GitHub** once linked under **Vercel → Account Settings → Authentication**.

### 2. Connecting GitHub & Enabling Auto-Deploy for All Collaborators
1. Log into Vercel (`sandgaidev@gmail.com`), go to **Account Settings → Authentication**, and connect the GitHub account that owns this repository.
2. Import this repository as a new Vercel project (Vite settings are pre-configured in `vercel.json`).
3. Copy any required Environment Variables from Vaibhav's old Vercel project before he deletes his deployment.
4. **Prevent Manual-Click Blocks When Collaborators Push (`ka-mukherjee`, etc.):**
   * In Vercel, open **Project → Settings → Git → Deploy Hooks**, create a hook named `github-actions-main` for branch `main`, and copy the generated webhook URL.
   * In GitHub, open **Repo → Settings → Secrets and variables → Actions**, and add `VERCEL_DEPLOY_HOOK_URL` with that URL.
   * Every push to `main` by *any* collaborator will run `.github/workflows/ci-deploy.yml` (`node --test` + `pnpm run build`) and automatically deploy to production.

### 3. Attaching All 3 Live Domains (`sng-ai`, `.com`, `.in`)
1. Have Vaibhav remove `shawandgoswami.in` / `.com` from his personal Vercel project (or delete his old deployment).
2. In the `sandgai` Vercel project, go to **Settings → Domains** and add all three domains:
   * `sng-ai` (primary domain, e.g. `sng-ai.com` / `sng.ai`)
   * `shawandgoswami.com`
   * `shawandgoswami.in`
3. Update the DNS records at your domain registrar to match Vercel's prompt (typically `A` record `@ → 76.76.21.21` and `CNAME` `www → cname.vercel-dns.com`). All three domains will reflect every `main` deployment automatically.

---

## Local Verification

```bash
node --test
pnpm run build
pnpm run dev
```
