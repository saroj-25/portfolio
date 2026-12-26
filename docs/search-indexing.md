# Search indexing

The website publishes its sitemap at https://sarojbhandari100.com.np/sitemap.xml
and references it in robots.txt.

After deploying, submit that sitemap under Sitemaps in Google Search Console
and Bing Webmaster Tools for the verified domain. Google requires access to
the Search Console property. Sitemap submission does not guarantee indexing.

IndexNow can notify participating search engines about the question pages.
Once the deployment and public key file are live, run
`node scripts/submit-indexnow.mjs`. The script verifies the hosted key and
reads the live sitemap before submitting question-page URLs. It prints the
HTTP response status. A successful response confirms receipt, not indexing.
