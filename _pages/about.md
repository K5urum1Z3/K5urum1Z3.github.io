---
permalink: /
title: "About me"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% assign doctoral = site.author.doctoral_training %}
<div class="hero" id="about-me">
  <div class="bio-grid">
    {% if page.author_profile %}{% include author-profile.html %}{% endif %}
    <div class="bio-copy">
      <section id="biography" data-search="About Me" aria-labelledby="about-title">
        <h2 id="about-title">About Me</h2>
        <p>I am a first-year <strong>Ph.D. student (2026 cohort)</strong> in the Department of Electronic Engineering at <strong>{{ site.author.employer | escape }} (SJTU)</strong>, in a joint doctoral training program with the <a href="{{ doctoral.partner_url }}">{{ doctoral.partner_name }} ({{ doctoral.partner_short }})</a>. My advisor at SJTU is <a href="{{ doctoral.advisor_url }}">Prof. {{ doctoral.advisor_name }} (<span lang="zh-CN">{{ doctoral.advisor_zh }}</span>)</a>.</p>
        <p>I received my bachelor's degree in <strong>Information and Computational Science</strong> from the School of Mathematics, Hefei University of Technology (HFUT) in 2026.</p>
        <p>With a background in mathematics and computational science, I am particularly interested in understanding visual intelligence from the perspective of representation, structure, and dynamics. My research interests include <strong>{{ site.author.research_interests | array_to_sentence_string | escape }}</strong>.</p>
        <p>I am passionate about developing principled and efficient representations for 3D data, and exploring how mathematical modeling, learning-based methods, and generative intelligence can be combined to better perceive, reconstruct, edit, and simulate the physical world.</p>
        <p class="email"><strong>Email</strong> <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a></p>
      </section>
      {% assign updates = site.data.publications | where_exp: "p", "p.submitted" | sort: "submitted" | reverse %}
      <section class="news" id="-news" aria-labelledby="news-title" data-search="News">
        <h2 id="news-title">News</h2>
        <ul>
          {% for paper in updates %}
          <li>
            <time datetime="{{ paper.submitted }}">{{ paper.submitted | date: "%b %d, %Y" }}</time>
            <a href="#{{ paper.id | escape }}">{{ paper.title | escape }}</a>
          </li>
          {% endfor %}
        </ul>
      </section>
      <section class="interests" id="interests" data-search="Interests" aria-label="Interests">
        <div>
          <h2>Research Interests</h2>
          <ul>
            {% for interest in site.author.research_interests %}<li>{{ interest | escape }}</li>{% endfor %}
          </ul>
        </div>
        <div>
          <h2>Outside Research</h2>
          <ul>
            <li><i class="fas fa-headphones" aria-hidden="true"></i>G.E.M.</li>
            <li><i class="fas fa-basketball-ball" aria-hidden="true"></i>Basketball</li>
            <li><i class="fas fa-clock" aria-hidden="true"></i>Kurumi Tokisaki <span>· Date A Live</span></li>
            <li class="reading">
              <i class="fas fa-book-open" aria-hidden="true"></i>
              <p lang="zh-CN" translate="no"><cite>《斗破苍穹》</cite><cite>《武动乾坤》</cite><cite>《大主宰》</cite></p>
              <span>Writer · <b lang="zh-CN" translate="no">天蚕土豆</b></span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  </div>
</div>

<div class="resume">
  <section id="-publications" aria-labelledby="publications-title">
    <h2 id="publications-title" data-search="Publications">Publications</h2>
    {% assign selected_papers = site.data.publications | where: "selected", true %}
    {% assign other_papers = site.data.publications | where: "selected", false %}
    {% if selected_papers.size > 0 %}
    <h3 class="group-title">Selected Publications</h3>
    {% include publication-list.html papers=selected_papers %}
    {% endif %}
    {% if other_papers.size > 0 %}
    <h3 class="group-title">Other Publications</h3>
    {% include publication-list.html papers=other_papers %}
    {% endif %}
  </section>

  <section id="-honors-and-awards" aria-labelledby="honors-title" data-search="Honors &amp; Awards">
    <h2 id="honors-title">Honors &amp; Awards</h2>
    <div class="award">
      <i class="fas fa-award" aria-hidden="true"></i>
      <div><h3>Chinese National Scholarship</h3><p>Top 0.2% nationwide</p></div>
      <time datetime="2024-12">Dec 2024</time>
    </div>
  </section>

  <section id="-educations" aria-labelledby="education-title" data-search="Education">
    <h2 id="education-title">Education</h2>
    <ol class="timeline">
      <li>
        <span class="dates">2026 – Present</span>
        <img src="{{ '/images/sjtu-emblem.jpg' | relative_url }}" alt="SJTU emblem" width="100" height="100" loading="lazy">
        <div>
          <h3>{{ site.author.employer | escape }}</h3>
          <p>Ph.D. student · Department of Electronic Engineering</p>
          <p>Joint doctoral training with the <a href="{{ doctoral.partner_url }}">{{ doctoral.partner_name }} ({{ doctoral.partner_short }})</a></p>
          <p>SJTU advisor · <a href="{{ doctoral.advisor_url }}">Prof. {{ doctoral.advisor_name }}</a></p>
        </div>
      </li>
      <li>
        <span class="dates">2022 – 2026</span>
        <img src="{{ '/images/hfut-emblem.jpg' | relative_url }}" alt="HFUT emblem" width="100" height="100" loading="lazy">
        <div>
          <h3>Hefei University of Technology</h3>
          <p>Bachelor's degree · Information and Computational Science</p>
          <p>School of Mathematics</p>
        </div>
      </li>
    </ol>
  </section>

  <section id="-internships" aria-labelledby="internships-title" data-search="Internships">
    <h2 id="internships-title">Internships</h2>
    <p class="empty">Updates will be added here.</p>
  </section>
</div>

<footer>
  <p>{{ site.author.name | escape }} <span>·</span> Research, music &amp; a little curiosity.</p>
  <p><i class="fas fa-clock" aria-hidden="true"></i> Passion, with perspective.</p>
</footer>
