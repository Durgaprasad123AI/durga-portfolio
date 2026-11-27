Optional: drop certificate images (RHCSA, Oracle, Power BI) in this folder.

To show them on the site, add a card inside the .certs block in index.html:

  <article class="cert-card reveal">
    <span class="cert-badge">RH</span>
    <div>
      <h4>Red Hat Certified System Administrator</h4>
      <p>Red Hat · 2026</p>
    </div>
    <span class="cert-tag">RHCSA</span>
  </article>

Keep filenames simple (lowercase, no spaces), e.g. rhcsa.png
