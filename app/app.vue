<script setup lang="ts">
import { name, jobTitle, intro, bio, bio2, experiences, projects } from '~/assets/data.json';

const title = `${name} — ${jobTitle}`;
const description = 'Frontend developer Alessandro Lelli’s portfolio, from luxury e-commerce sites to Chrome extensions and Photoshop plugins.';
const currentSection = ref('');

useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website', twitterCard: 'summary' });
</script>

<template>
  <MouseLight />
  <a class="skip-link" href="#main">Skip to content</a>
  <div id="top" class="portfolio">
    <header class="profile">
      <div class="identity">
        <AlpineDusk :section="currentSection || 'about'" />
        <h1>
          <a href="#top">{{ name }}<span aria-hidden="true">.</span></a>
        </h1>
        <p class="job">{{ jobTitle }}</p>
        <p class="intro">{{ intro }}</p>
        <div class="connections">
          <SocialLinks />
          <ResumeLinks />
        </div>
      </div>
      <SectionNav v-model="currentSection" />
    </header>

    <main id="main" tabindex="-1">
      <section id="about" aria-labelledby="about-title">
        <h2 id="about-title">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="7" r="4" />
            <path d="M4.5 21v-1.5a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5V21" />
          </svg>
          About
        </h2>
        <div class="bio space-y-4">
          <p>{{ bio }}</p>
          <p>{{ bio2 }}</p>
        </div>
      </section>

      <section id="experiences" aria-labelledby="experience-title">
        <h2 id="experience-title">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="6.5" width="20" height="14" rx="3" />
            <path d="M8.5 6.5v-2a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M2 11q10 5 20 0M12 12v2.5" />
          </svg>
          Experience
        </h2>
        <ol class="timeline">
          <li v-for="role in experiences" :key="role.id" class="relative">
            <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3>
                <ExternalLink :href="role.url"
                  >{{ role.jobTitle }} <span class="company">·&nbsp;{{ role.company }}</span></ExternalLink
                >
              </h3>
              <span class="date">{{ role.date }}</span>
            </div>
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
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 17.5v-12A2.5 2.5 0 0 1 4.5 3h4L12 6.5h7.5A2.5 2.5 0 0 1 22 9v8.5a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5Z" />
          </svg>
          Projects
        </h2>
        <ul>
          <li v-for="project in projects" :key="project.id" class="project">
            <div class="thumbnail">
              <img :src="`./images/${project.imageName}`" alt="" width="320" height="200" loading="lazy" decoding="async" />
            </div>
            <div class="contents sm:block">
              <h3>
                <ExternalLink :href="project.url">{{ project.title }}</ExternalLink>
              </h3>
              <p class="detail col-span-full">{{ project.description }}</p>
            </div>
          </li>
        </ul>
      </section>

      <footer class="flex items-start justify-between gap-6 border-t border-white/10 pt-6 text-sm leading-6">
        <p class="max-w-sm">
          Design inspired by <a href="https://brittanychiang.com/">Brittany Chiang</a>. Built with <a href="https://nuxt.com/">Nuxt</a> and
          <a href="https://tailwindcss.com/">Tailwind CSS</a>, set in <a href="https://rsms.me/inter/">Inter</a> and hosted on
          <a href="https://pages.github.com/">GitHub Pages</a>.
        </p>
        <a href="#top" class="back-top" aria-label="Back to top">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <path d="M12 21V3m-8 8 8-8 8 8" />
          </svg>
        </a>
      </footer>
    </main>
  </div>
</template>
