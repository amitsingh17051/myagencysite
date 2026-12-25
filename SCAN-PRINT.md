# Metro Tech Seva · Scan & Print

The public route is /print. A4 single-sided rates are ₹10 monochrome and ₹15 colour. Update any existing database menu entries separately through Admin → Menu. The seed only affects new installations.

## Server

1. Use Node 22.13+ and PostgreSQL, or the supplied Docker Compose setup. Back up the existing database. Keep .env private. Set SITE_URL=https://metrotechseva.com, CASHFREE_MODE=sandbox, CASHFREE_APP_ID and CASHFREE_SECRET_KEY using your Cashfree Payments sandbox credentials. Set PRINT_AGENT_TOKEN to a unique random secret generated privately with e.g. `openssl rand -hex 32`. Only the station needs this token. Never put gateway secrets on the station or in browser code.
2. Enable UPI and whitelist the website in Cashfree. Configure HTTPS on the same domain and set the reverse proxy request limit to 16 MB (Nginx `client_max_body_size 16m;`). Keep API responses out of caches. Do not log payloads or Authorization headers.
3. Deploy with `docker compose up -d --build` in the server checkout. Its existing entrypoint applies the additive Prisma schema. Without Docker run `npm ci`, `npm run db:generate`, `npm run db:push`, `npm run build`, `npm start`. The prebuild/predev step prepares PDF.js assets. Run `node scripts/test-print.cjs` for offline route tests.

## Windows station

1. Keep LocalPrintAgent.ps1, MetroPrinter.cs and Start-Print-Agent.cmd together on the PC with the Canon G2010 series driver. Load A4 and confirm the correct printer is connected. Windows may report Normal even if a USB printer is disconnected.
2. Double-click Start-Print-Agent.cmd and enter PRINT_AGENT_TOKEN when prompted. The token is encrypted for that Windows account. The script checks the driver and runs hidden. For automatic startup put a shortcut to the launcher in shell:startup for that account. Sign out to stop the agent. Use -Setup again after rotating the token.
3. For diagnostics run `powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\scripts\LocalPrintAgent.ps1 -Check` from the project root. Omit -Check for foreground polling. Review %LOCALAPPDATA%\MetroTechSeva\station.log and the Windows queue. The agent makes outbound HTTPS requests every four seconds.
4. Test with a non-sensitive file and Cashfree sandbox. Check amount, return page and test confirmation. Sandbox never prints. Switch to production credentials and CASHFREE_MODE=production only when ready, redeploy and check a small paid job in each mode before displaying public/print-counter.html. Verify the QR destination on a phone.

## Operation and privacy

One unlocked PDF or up to 20 images. Choose up to 20 distinct pages and 10 copies. The phone rasterises pages at up to roughly 200 dpi. Review the first selected page. Pages fit within the printable area and may shrink. Avoid this workflow for exact-size documents. The web server converts monochrome jobs to grey and stores selected JPEG pages in PostgreSQL. The customer phone is passed to Cashfree and excluded from PrintJob.

The agent drives server-side Cashfree order polling even when the customer closes the tab. An order expires at checkout after 15 minutes. After a 30-second heartbeat lapse new orders are blocked. While offline, verification and retention cleanup pause. On resumed polling, jobs older than 24 hours lose their files, including unprinted orders. Metadata expires after seven days. Protect backups and the Windows spooler separately.

Submission to Windows clears the online document. A spooler acknowledgement cannot confirm paper output. When delivery is uncertain, check the queue and Cashfree using the last eight order ID characters. A job stuck sending goes to review after ten minutes of continued polling. Reconcile missed orders manually and arrange a reprint or refund if necessary. There is no automatic refund or blind retry.

References: [Cashfree checkout](https://www.cashfree.com/docs/payments/online/web/redirect), [create order](https://www.cashfree.com/docs/api-reference/payments/latest/orders/create-order).
