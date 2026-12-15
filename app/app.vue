<script setup lang="ts">
import { name, jobTitle, intro, bio, bio2, experiences, projects } from '~/assets/data.json';

const title = `${name} — ${jobTitle}`;
const description = 'Frontend developer Alessandro Lelli’s portfolio, from luxury e-commerce sites to Chrome extensions and Photoshop plugins.';

useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website', twitterCard: 'summary' });
</script>

<template>
  <MouseLight />
  <a class="skip-link" href="#main">Skip to content</a>
  <div id="top" class="portfolio relative mx-auto grid items-start px-6 sm:px-12 lg:px-16">
    <header class="profile flex flex-col items-start">
      <h1 class="font-bold">
        <a href="#top">{{ name }}<span aria-hidden="true" class="text-rose-400">.</span></a>
      </h1>
      <p class="mt-2 text-xl font-medium tracking-tight text-rose-300 sm:text-2xl">{{ jobTitle }}</p>
      <p class="mt-5 max-w-sm text-pretty leading-7">{{ intro }}</p>
      <SectionNav class="mt-6 lg:mt-12" />
      <div class="landscape" aria-hidden="true"></div>
      <SocialLinks />
    </header>

    <main id="main" tabindex="-1">
      <section id="about" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <div class="space-y-4 leading-7">
          <p>{{ bio }}</p>
          <p>{{ bio2 }}</p>
        </div>
      </section>

      <section id="experiences" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <ol class="timeline">
          <li v-for="role in experiences" :key="role.id" class="relative">
            <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3>
                <ExternalLink :href="role.url">{{ role.jobTitle }} <span class="text-rose-300">·</span> {{ role.company }}</ExternalLink>
              </h3>
              <span class="date">{{ role.date }}</span>
            </div>
            <p v-if="role.description" class="detail">{{ role.description }}</p>
            <ul v-if="role.projects?.length" aria-label="Projects" class="mt-3 space-y-1.5 text-sm font-medium leading-6 text-rose-200">
              <li v-for="project in role.projects" :key="project.url">
                <ExternalLink :href="project.url">{{ project.title }}</ExternalLink>
              </li>
            </ul>
            <ul v-if="role.technologies.length" aria-label="Technologies used" class="mt-3 flex flex-wrap gap-1.5">
              <li v-for="technology in role.technologies" :key="technology" class="rounded-full bg-rose-400/10 px-3 py-1 text-xs font-medium text-rose-200">
                {{ technology }}
              </li>
            </ul>
          </li>
        </ol>
        <div class="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-rose-200">
          <ExternalLink v-for="lang in ['en', 'it']" :key="lang" :href="`./resume_${lang}.pdf`" :hreflang="lang">
            Résumé ({{ lang.toUpperCase() }})
          </ExternalLink>
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        <ul class="space-y-10">
          <li v-for="project in projects" :key="project.id" class="project relative grid items-center gap-x-4 sm:items-start sm:gap-x-6">
            <img
              :src="`./images/${project.imageName}`"
              alt=""
              width="320"
              height="200"
              loading="lazy"
              decoding="async"
              class="aspect-[8/5] w-full rounded-lg border border-white/10 object-cover"
            />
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
        <a href="#top" class="shrink-0 py-1" aria-label="Back to top">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <path d="M12 21V3m-8 8 8-8 8 8" />
          </svg>
        </a>
      </footer>
    </main>
  </div>
</template>
