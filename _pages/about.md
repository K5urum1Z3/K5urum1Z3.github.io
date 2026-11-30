---
permalink: /
title: "About me"
excerpt: "About me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% assign doctoral = site.author.doctoral_training %}
<section class="content-card about-card" id="about-me" aria-labelledby="about-title">
  <div class="section-eyebrow"><span class="eyebrow-line"></span> RESEARCH &amp; BEYOND</div>
  <h2 id="about-title" class="about-title">About Me<span class="title-period">.</span></h2>
  <p>I am a first-year <strong>Ph.D. student (2026 cohort)</strong> in the Department of Electronic Engineering at <strong class="accent">Shanghai Jiao Tong University (SJTU)</strong>, in a joint doctoral training program with the <a href="{{ doctoral.partner_url }}">{{ doctoral.partner_name }} ({{ doctoral.partner_short }})</a>. My advisor at SJTU is <a href="{{ doctoral.advisor_url }}">Prof. {{ doctoral.advisor_name }} (<span lang="zh-CN">{{ doctoral.advisor_zh }}</span>)</a>.</p>
  <p>I received my bachelor's degree in Information and Computational Science from the School of Mathematics, Hefei University of Technology (HFUT) in 2026.</p>
  <p>With a background in mathematics and computational science, I am particularly interested in understanding visual intelligence from the perspective of representation, structure, and dynamics. My research interests include <strong class="accent">{{ site.author.research_interests | array_to_sentence_string | escape }}</strong>.</p>
  <p>I am passionate about developing principled and efficient representations for 3D data, and exploring how mathematical modeling, learning-based methods, and generative intelligence can be combined to better perceive, reconstruct, edit, and simulate the physical world.</p>
  <div class="personal-interests" role="group" aria-label="Outside research">
    <span class="personal-interests__label">Outside research</span>
    <span class="interest"><i class="fas fa-headphones" aria-hidden="true"></i> G.E.M.</span>
    <span class="interest"><i class="fas fa-basketball-ball" aria-hidden="true"></i> Basketball</span>
    <span class="interest interest--kurumi"><i class="fas fa-clock" aria-hidden="true"></i> Kurumi Tokisaki <span class="interest__series">· Date A Live</span></span>
  </div>
</section>

<section class="content-card" id="-news" aria-labelledby="news-title">
  <h2 class="card-title" id="news-title"><i class="fas fa-rss" aria-hidden="true"></i> News</h2>
</section>

<section class="content-card" id="-publications" aria-labelledby="publications-title">
  <h2 class="card-title" id="publications-title"><i class="fas fa-file-alt" aria-hidden="true"></i> Publications</h2>
  <div class="publication-group">
    <h3>Selected Publications</h3>
    {% assign selected_papers = site.data.publications | where: "selected", true %}
    {% include publication-list.html papers=selected_papers %}
  </div>
  <div class="publication-group">
    <h3>Other Publications</h3>
    {% assign other_papers = site.data.publications | where: "selected", false %}
    {% include publication-list.html papers=other_papers %}
  </div>
</section>

<section class="content-card" id="-honors-and-awards" aria-labelledby="honors-title">
  <h2 class="card-title" id="honors-title"><i class="fas fa-award" aria-hidden="true"></i> Honors &amp; Awards</h2>
  <div class="timeline-row"><time datetime="2024-12">Dec 2024</time><p><strong>Chinese National Scholarship</strong><span class="entry-detail">Top 0.2% nationwide</span></p></div>
</section>

<section class="content-card" id="-educations" aria-labelledby="education-title">
  <h2 class="card-title" id="education-title"><i class="fas fa-graduation-cap" aria-hidden="true"></i> Education</h2>
  <div class="education-entry">
    <img class="school-emblem" src="images/sjtu-emblem.jpg" alt="Shanghai Jiao Tong University emblem" width="56" height="56" loading="lazy">
    <div class="education-copy">
      <h3>Shanghai Jiao Tong University</h3>
      <p>Ph.D. student · Department of Electronic Engineering</p>
      <p>Joint doctoral training with the <a href="{{ doctoral.partner_url }}">{{ doctoral.partner_name }} ({{ doctoral.partner_short }})</a></p>
      <p>SJTU advisor: <a href="{{ doctoral.advisor_url }}">Prof. {{ doctoral.advisor_name }}</a></p>
      <span class="education-date">2026 – Present</span>
    </div>
  </div>
  <div class="education-entry"><img class="school-emblem" src="images/hfut-emblem.jpg" alt="Hefei University of Technology emblem" width="56" height="56" loading="lazy"><div class="education-copy"><h3>Hefei University of Technology</h3><p>Bachelor's degree · Information and Computational Science<br>School of Mathematics</p><span class="education-date">2022 – 2026</span></div></div>
</section>

<section class="content-card" id="-internships" aria-labelledby="internships-title">
  <h2 class="card-title" id="internships-title"><i class="fas fa-briefcase" aria-hidden="true"></i> Internships</h2>
  <p class="empty-note">Updates will be added here.</p>
</section>
<footer class="page-note">Junjie Zhao <span aria-hidden="true">·</span> Research, music &amp; a little curiosity.</footer>
