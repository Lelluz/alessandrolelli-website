<script setup lang="ts">
import { name, jobTitle, intro, bio, bio2, bio3, experiences, projects } from '~/assets/data.json';

const title = `${name} — ${jobTitle}`;
const description = 'Frontend developer Alessandro Lelli’s portfolio, from luxury e-commerce sites to Chrome extensions and Photoshop plugins.';
const [firstName, ...surnames] = name.split(' ');
const lastName = surnames.join(' ');
const recordIcon = './favicon.svg';
const playing = ref(false);

useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website', twitterCard: 'summary' });
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <div id="top" class="portfolio" :class="{ playing }">
    <header class="masthead">
      <div class="page-width">
        <a href="#top" class="signature" :aria-label="`${name}, back to top`">
          <img class="record" :src="recordIcon" width="48" height="48" alt="" />
          <span>{{ firstName?.[0] }}. {{ lastName }}</span>
        </a>
        <SectionNav />
        <JazzPlayer v-model="playing" />
      </div>
    </header>

    <main id="main" class="page-width" tabindex="-1">
      <div class="hero">
        <div class="billing">
          <p class="job">
            <svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
              <path d="m7 5-5 5 5 5m14-10 5 5-5 5M17 2l-6 16" />
            </svg>
            {{ jobTitle }}
          </p>
          <h1>
            {{ firstName }} <em>{{ lastName }}</em>
          </h1>
        </div>
        <JazzCat />
        <div class="introduction">
          <p class="intro">{{ intro }}</p>
          <div class="connections">
            <ResumeLinks />
            <SocialLinks />
          </div>
        </div>
      </div>

      <section id="about" aria-labelledby="about-title">
        <h2 id="about-title"><span aria-hidden="true">01</span>About me</h2>
        <div class="bio">
          <p>{{ bio }}</p>
          <p>{{ bio2 }}</p>
          <p>{{ bio3 }}</p>
        </div>
      </section>

      <section id="experiences" aria-labelledby="experience-title">
        <h2 id="experience-title"><span aria-hidden="true">02</span>Experience</h2>
        <div>
          <ol class="timeline">
            <li v-for="role in experiences" :key="role.id">
              <div class="role">
                <h3>
                  <ExternalLink :href="role.url">{{ role.company }}</ExternalLink>
                </h3>
                <span class="date">{{ role.date }}</span>
              </div>
              <p class="position">{{ role.jobTitle }}</p>
              <p v-if="role.description" class="detail">{{ role.description }}</p>
              <ul v-if="role.projects?.length" aria-label="Projects" class="work-links">
                <li v-for="project in role.projects" :key="project.url">
                  <ExternalLink :href="project.url">{{ project.title }}</ExternalLink>
                </li>
              </ul>
              <ul v-if="role.technologies.length" aria-label="Technologies used" class="tags">
                <li v-for="technology in role.technologies" :key="technology">{{ technology }}</li>
              </ul>
            </li>
          </ol>
          <div class="resume-links">
            <ExternalLink v-for="lang in ['en', 'it']" :key="lang" :href="`./resume_${lang}.pdf`" :hreflang="lang">
              Résumé ({{ lang.toUpperCase() }})
            </ExternalLink>
          </div>
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title"><span aria-hidden="true">03</span>Projects</h2>
        <ul>
          <li v-for="project in projects" :key="project.id" class="project">
            <div class="thumbnail">
              <img :src="`./images/${project.imageName}`" alt="" width="320" height="200" loading="lazy" decoding="async" />
            </div>
            <div>
              <h3>
                <ExternalLink :href="project.url">{{ project.title }}</ExternalLink>
              </h3>
              <p class="detail">{{ project.description }}</p>
            </div>
          </li>
        </ul>
      </section>
    </main>
    <footer class="page-width">
      <p>Built with <a href="https://nuxt.com/">Nuxt</a> and <a href="https://tailwindcss.com/">Tailwind CSS</a> by {{ name }}.</p>
      <a href="#top" class="back-top">
        Back to top
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
          <path d="M12 21V3m-8 8 8-8 8 8" />
        </svg>
      </a>
    </footer>
  </div>
</template>
