---
layout: academic-section
title: "Software"
permalink: /software/
author_profile: true
---

<link rel="stylesheet" href="{{ '/assets/css/research-software.css' | relative_url }}">

<div class="research-software">
<p class="software-intro">Research tools for structural demand estimation, national pricing, and dynamic games. Each project includes installation instructions, examples, and documentation of its current scope.</p>

<article class="software-project" aria-labelledby="pyblp_fast-title">
  <div class="software-project__meta"><span>Python</span><span>Research software</span></div>
  <h2 id="pyblp_fast-title"><a href="https://github.com/mmecon/pyblp_fast">PyBLP Fast</a></h2>
  <p class="software-project__subtitle">PyBLP performance fork</p>
  <p>A performance-focused fork of PyBLP for differentiated-product demand and supply estimation with micro moments. Factored derivatives, memory-efficient contractions, and controlled parallel processing accelerate supported model calculations.</p>
  <dl><dt>Use it for</dt><dd>Demand and supply GMM with computationally demanding analytical derivatives or micro moments.</dd><dt>Validation</dt><dd>Includes checks against stock PyBLP 1.3.0 and reproducible benchmark scripts.</dd></dl>
  <p class="software-project__scope">An independent PyBLP fork. Acceleration depends on the specification; optional Rust checks were not rebuilt in the current audit.</p>
  <div class="software-project__links"><a href="https://github.com/mmecon/pyblp_fast">Source code and installation</a><a href="https://github.com/mmecon/pyblp_fast/blob/main/validation/audit-2026-11-29.json">Validation evidence</a><a href="https://github.com/mmecon/pyblp_fast/blob/main/CITATION.cff">Citation</a></div>
</article>

<article class="software-project" aria-labelledby="pyblp_year_supply-title">
  <div class="software-project__meta"><span>Python</span><span>Research software</span></div>
  <h2 id="pyblp_year_supply-title"><a href="https://github.com/mmecon/pyblp_year_supply">PyBLP Year Supply</a></h2>
  <p class="software-project__subtitle">Local demand, national pricing</p>
  <p>A PyBLP extension for many local demand markets within a common pricing region. Firms choose one price per product across the group, using market-size-weighted demand and supply conditions.</p>
  <dl><dt>Use it for</dt><dd>Municipality-year demand with country-year pricing, including cost recovery and national merger-price counterfactuals.</dd><dt>Validation</dt><dd>Independent national-profit, analytical-gradient, stock-equivalence, and parallel checks. Municipality scaling benchmarks distinguish fixed-parameter evaluations from full estimation.</dd></dl>
  <p class="software-project__scope">Grouped supply does not yet support passthrough, supply-side bootstrap, or supply-side optimal instruments. It is separate from PyBLP Fast.</p>
  <div class="software-project__links"><a href="https://github.com/mmecon/pyblp_year_supply">Source code and installation</a><a href="https://github.com/mmecon/pyblp_year_supply/blob/main/benchmarks/municipality-scaling.json">Scaling evidence</a><a href="https://github.com/mmecon/pyblp_year_supply/blob/main/CITATION.cff">Citation</a></div>
</article>

<article class="software-project" aria-labelledby="BBLJulia-title">
  <div class="software-project__meta"><span>Julia</span><span>Research software</span></div>
  <h2 id="BBLJulia-title"><a href="https://github.com/mmecon/BBLJulia">BBLJulia</a></h2>
  <p class="software-project__subtitle">Dynamic-game estimation in Julia</p>
  <p>A Julia implementation of the Bajari, Benkard, and Levin two-step estimator, with simulation, diagnostic and inference tools, and discrete- and continuous-time equilibrium utilities.</p>
  <dl><dt>Use it for</dt><dd>Research on dynamic investment, entry, exit, and imperfect competition under the maintained model.</dd><dt>Validation</dt><dd>Includes a tested core package, synthetic examples, and documentation of the maintained model.</dd></dl>
  <p class="software-project__scope">Research software with explicit model and identification limits. The continuous-time utilities are solvers and simulators, not a continuous-time estimator; published-table replication remains incomplete.</p>
  <div class="software-project__links"><a href="https://github.com/mmecon/BBLJulia">Source code and installation</a><a href="https://github.com/mmecon/BBLJulia/blob/main/docs/limitations.md">Model assumptions and limits</a><a href="https://github.com/mmecon/BBLJulia/blob/main/CITATION.cff">Citation</a></div>
</article>

<div class="software-method-note">
<h2>Choosing the pricing level</h2>
<p>Local demand and national supply are different parts of the model. In PyBLP Year Supply, <code>market_ids</code> identifies the local demand market, while <code>pricing_ids</code> groups markets sharing one firm-chosen product price. <code>product_ids</code> matches products across those markets and <code>market_sizes</code> supplies population or household weights.</p>
<dl><dt>Demand market</dt><dd>Municipality × year</dd><dt>Pricing group</dt><dd>Country × year</dd></dl>
</div>

<p class="software-footer-note">These are research implementations. The repositories describe tested configurations and known limits. The Python forks share the <code>pyblp</code> import name, so install each in a separate environment. Original contributions are MIT licensed, with upstream authorship and notices retained.</p>
</div>
