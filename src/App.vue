<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import profilePhoto from './assets/yonas-profile.webp.jpg'

const cvUrl =
  'https://drive.google.com/file/d/1F2i0JW6lo_T2eoNZP0K3asGRokA_E_o0/view?usp=sharing'
const githubUrl = 'https://github.com/yonasdese8315-art'

const currentYear = new Date().getFullYear()
const menuOpen = ref(false)
const isScrolled = ref(false)
const activeSection = ref('home')
const activeCategory = ref('all')

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
]

const roles = [
  'Computer Engineering Student',
  'Backend Developer',
  'Java & Spring Boot Developer',
  'Full-Stack Web Developer'
]
const displayedRole = ref(roles[0])

const heroTags = [
  'Java & Spring Boot',
  'PHP & MySQL',
  'Vue.js',
  'Computer Systems'
]

const aboutFacts = [
  { label: 'Degree', value: 'B.Sc. in Computer Engineering' },
  { label: 'University', value: 'Bahir Dar University (4th Year)' },
  { label: 'Location', value: 'Bahir Dar, Ethiopia' },
  { label: 'Focus', value: 'Backend & Full-Stack Dev' }
]

const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['Java', 'PHP', 'JavaScript']
  },
  {
    title: 'Backend & APIs',
    items: ['Spring Boot', 'Spring Security', 'REST APIs']
  },
  {
    title: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'Vue.js']
  },
  {
    title: 'Databases',
    items: ['Microsoft SQL Server', 'MySQL', 'PostgreSQL']
  }
]

const devTools = ['IntelliJ IDEA', 'VS Code', 'Git', 'GitHub']

const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend / Java' },
  { id: 'fullstack', label: 'Full-Stack / PHP' },
  { id: 'frontend', label: 'Frontend / Vue' }
]

const projects = [
  {
    name: 'CampusFind',
    category: 'backend',
    categoryLabel: 'BACKEND & SECURITY',
    accent: 'cyan',
    featured: true,
    type: 'University Group Project',
    status: 'Academic Project',
    description:
      'A University Lost and Found Management System designed to help students and university staff report, find, and claim lost items.',
    workflow:
      'Report a lost or found item, search available reports, and submit a claim.',
    database: 'Microsoft SQL Server',
    responsibility:
      'Implemented user authentication, registration, account management, Spring Security, and role-based access control (RBAC).',
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'SQL Server']
  },
  {
    name: 'CareStream PMS',
    category: 'fullstack',
    categoryLabel: 'FULL-STACK WEB SYSTEM',
    accent: 'emerald',
    featured: true,
    type: 'Individual Academic Project',
    status: 'Academic Project',
    description:
      'A web-based Patient Management System developed to support hospital operations and patient-related services.',
    workflow:
      'Patient registration, appointment scheduling, medical records, and prescriptions.',
    database: 'MySQL',
    responsibility:
      'Independently designed and developed the application, database schema, and core hospital workflows.',
    technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript']
  },
  {
    name: 'Personal Developer Portfolio',
    category: 'frontend',
    categoryLabel: 'FRONTEND / VUE.JS',
    accent: 'indigo',
    featured: false,
    type: 'Personal Project',
    status: 'Live Site',
    liveUrl: 'https://tubular-begonia-5244d2.netlify.app',
    description:
      'Responsive dark-mode portfolio built with Vue 3 and Vite, featuring interactive project filtering, scroll-spy navigation, and Netlify Forms.',
    workflow:
      'Category-filtered project showcase, smooth section navigation, and serverless contact submission.',
    database: 'Static SPA · Netlify',
    responsibility:
      'Designed and built the responsive component layout, custom CSS theme, and production Netlify deployment.',
    technologies: ['Vue 3', 'Vite', 'JavaScript', 'CSS3', 'Netlify Forms']
  }
]

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') return projects
  return projects.filter((project) => project.category === activeCategory.value)
})

const interests = [
  'Backend Development',
  'Full-Stack Development (Backend-Focused)',
  'Software Engineering',
  'Database Management',
  'Web Application Development',
  'Computer Architecture',
  'Embedded Systems',
  'Digital Electronics',
  'Microcontrollers'
]

const contactItems = [
  {
    label: 'Email',
    text: 'yonasdese8315@gmail.com',
    href: 'mailto:yonasdese8315@gmail.com',
    external: false
  },
  {
    label: 'Phone',
    text: '0976521278',
    href: 'tel:0976521278',
    external: false
  },
  {
    label: 'GitHub',
    text: 'github.com/yonasdese8315-art',
    href: githubUrl,
    external: true
  },
  {
    label: 'Telegram',
    text: '@jo8315',
    href: 'https://t.me/jo8315',
    external: true
  },
  {
    label: 'Location',
    text: 'Bahir Dar, Ethiopia',
    href: null,
    external: false
  }
]

const form = ref({
  name: '',
  email: '',
  message: '',
  botField: ''
})
const formStatus = ref('idle')

async function handleContactSubmit() {
  if (formStatus.value === 'submitting') return
  formStatus.value = 'submitting'

  try {
    const body = new URLSearchParams({
      'form-name': 'contact',
      'bot-field': form.value.botField,
      name: form.value.name,
      email: form.value.email,
      message: form.value.message
    })

    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString()
    })

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`)
    }

    formStatus.value = 'success'
    form.value = { name: '', email: '', message: '', botField: '' }
  } catch {
    formStatus.value = 'error'
  }
}

let typingTimer = null
let revealObserver = null

function updateScrollState() {
  isScrolled.value = window.scrollY > 36

  const scrollMarker = window.scrollY + 140
  let currentId = navLinks[0].id
  for (const link of navLinks) {
    const section = document.getElementById(link.id)
    if (section && section.offsetTop <= scrollMarker) {
      currentId = link.id
    }
  }
  activeSection.value = currentId
}

function handleKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
  }
}

function startTypewriter() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  let roleIndex = 0
  let charIndex = roles[0].length
  let isDeleting = true

  const tick = () => {
    const target = roles[roleIndex]
    let delay = isDeleting ? 38 : 68

    if (isDeleting) {
      charIndex -= 1
      displayedRole.value = target.slice(0, charIndex)
      if (charIndex === 0) {
        isDeleting = false
        roleIndex = (roleIndex + 1) % roles.length
        delay = 280
      }
    } else {
      charIndex += 1
      displayedRole.value = target.slice(0, charIndex)
      if (charIndex === target.length) {
        isDeleting = true
        delay = 1900
      }
    }

    typingTimer = window.setTimeout(tick, delay)
  }

  typingTimer = window.setTimeout(tick, 1800)
}

function setupRevealObserver() {
  const nodes = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nodes.forEach((node) => node.classList.add('is-visible'))
    return
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.08 }
  )

  nodes.forEach((node) => revealObserver.observe(node))
}

onMounted(() => {
  updateScrollState()
  window.addEventListener('scroll', updateScrollState, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  startTypewriter()
  setupRevealObserver()
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollState)
  window.removeEventListener('keydown', handleKeydown)
  if (typingTimer !== null) window.clearTimeout(typingTimer)
  if (revealObserver) revealObserver.disconnect()
})
</script>

<template>
  <div class="portfolio">

    <!-- Navigation -->
    <header class="navbar" :class="{ 'is-scrolled': isScrolled }">
      <a href="#home" class="logo">YD<span>.</span></a>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="main-navigation"
        :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="menuOpen = !menuOpen"
      >
        <span></span><span></span><span></span>
      </button>

      <nav id="main-navigation" class="navigation" :class="{ 'is-open': menuOpen }">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          :class="{ 'is-active': activeSection === link.id }"
          @click="menuOpen = false"
        >
          {{ link.label }}
        </a>
      </nav>
    </header>

    <main>

      <!-- Home Section -->
      <section id="home" class="hero">

        <div class="hero-content">
          <div class="availability-pill">
            <span class="pulse-dot" aria-hidden="true"></span>
            Available for opportunities
          </div>

          <p class="greeting">HELLO, I'M</p>

          <h1>Yonas Dessie</h1>

          <h2 class="hero-role">
            <span class="role-text">{{ displayedRole }}</span><span class="role-cursor" aria-hidden="true">|</span>
          </h2>

          <p class="hero-description">
            Fourth-year Computer Engineering student at Bahir Dar University
            focused on backend development, Java &amp; Spring Boot systems,
            and modern web applications.
          </p>

          <div class="hero-tags">
            <span v-for="tag in heroTags" :key="tag">{{ tag }}</span>
          </div>

          <div class="hero-buttons">
            <a href="#projects" class="btn primary-btn">
              Explore My Projects
            </a>

            <a href="#contact" class="btn secondary-btn">
              Contact Me
            </a>

            <a
              :href="cvUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn ghost-btn"
            >
              Download CV ↗
            </a>
          </div>

          <div class="social-links">
            <a
              :href="githubUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a href="mailto:yonasdese8315@gmail.com">
              Email
            </a>
            <a
              href="https://t.me/jo8315"
              target="_blank"
              rel="noopener noreferrer"
            >
              Telegram ↗
            </a>
          </div>
        </div>

        <!-- Profile Photo -->
        <div class="hero-visual">
          <div class="profile-container">
            <img
              :src="profilePhoto"
              alt="Portrait of Yonas Dessie"
              class="profile-photo"
            />
          </div>

          <div class="floating-badge badge-top" aria-hidden="true">
            <strong>Bahir Dar Univ.</strong>
            <span>B.Sc. Computer Eng.</span>
          </div>

          <div class="floating-badge badge-bottom" aria-hidden="true">
            <strong>Backend-Focused</strong>
            <span>Java · Spring · SQL</span>
          </div>
        </div>

      </section>

      <!-- About Section -->
      <section id="about" class="section section-alt">

        <div class="section-heading reveal">
          <p class="section-label">GET TO KNOW ME</p>
          <h2>About Me</h2>
        </div>

        <div class="about-layout reveal">
          <div class="about-content">
            <p>
              I am a fourth-year Computer Engineering student at
              Bahir Dar University with a strong interest in software
              development and computer systems.
            </p>

            <p>
              I have practical experience building applications with Java,
              PHP, JavaScript, Spring Boot, and relational databases
              (Microsoft SQL Server, MySQL, PostgreSQL) across both
              individual and group projects.
            </p>

            <p>
              My main focus is backend development and secure application
              architecture, while also enjoying Vue.js frontend work and
              low-level topics like computer architecture and embedded systems.
            </p>
          </div>

          <div class="about-facts">
            <div v-for="fact in aboutFacts" :key="fact.label" class="fact-card">
              <span class="fact-label">{{ fact.label }}</span>
              <strong class="fact-value">{{ fact.value }}</strong>
            </div>
          </div>
        </div>

      </section>

      <!-- Skills Section -->
      <section id="skills" class="section">

        <div class="section-heading reveal">
          <p class="section-label">WHAT I WORK WITH</p>
          <h2>Technical Skills</h2>
        </div>

        <div class="skills-grid reveal">

          <div
            v-for="skill in skillGroups"
            :key="skill.title"
            class="skill-card"
          >
            <h3>{{ skill.title }}</h3>

            <div class="skill-tags">
              <span
                v-for="item in skill.items"
                :key="item"
                class="skill-tag"
              >
                {{ item }}
              </span>
            </div>
          </div>

        </div>

        <div class="tools-bar reveal">
          <span class="tools-label">Development Tools</span>
          <div class="skill-tags">
            <span v-for="tool in devTools" :key="tool" class="skill-tag">
              {{ tool }}
            </span>
          </div>
        </div>

      </section>

      <!-- Projects Section -->
      <section id="projects" class="section section-alt">

        <div class="projects-header reveal">
          <div class="section-heading">
            <p class="section-label">MY WORK</p>
            <h2>Featured Projects</h2>
          </div>

          <div class="project-filters" role="group" aria-label="Filter projects by category">
            <button
              v-for="filter in projectFilters"
              :key="filter.id"
              type="button"
              class="filter-btn"
              :class="{ 'is-active': activeCategory === filter.id }"
              @click="activeCategory = filter.id"
            >
              {{ filter.label }}
            </button>
          </div>
        </div>

        <div class="projects-grid">

          <article
            v-for="project in filteredProjects"
            :key="project.name"
            class="project-card"
            :class="[`accent-${project.accent}`, { 'is-featured': project.featured }]"
          >

            <div class="project-top">
              <span class="project-category">{{ project.categoryLabel }}</span>
              <span v-if="project.featured" class="featured-badge">★ Featured</span>
              <span v-else class="project-status">{{ project.status }}</span>
            </div>

            <div class="project-meta">
              <p class="project-type">{{ project.type }}</p>
              <span v-if="project.featured" class="project-status">{{ project.status }}</span>
            </div>

            <h3>{{ project.name }}</h3>

            <p class="project-description">
              {{ project.description }}
            </p>

            <div class="project-workflow">
              <h4>Core Workflow</h4>
              <p>{{ project.workflow }}</p>
            </div>

            <div class="project-responsibility">
              <h4>My Contribution</h4>
              <p>{{ project.responsibility }}</p>
            </div>

            <div class="technology-list">
              <span
                v-for="technology in project.technologies"
                :key="technology"
              >
                {{ technology }}
              </span>
            </div>

            <div class="project-footer">
              <p class="project-database">
                <span>Stack / DB</span>
                <strong>{{ project.database }}</strong>
              </p>

              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >
                Live Site ↗
              </a>
            </div>

          </article>

        </div>

      </section>

      <!-- Education & Interests Section -->
      <section id="education" class="section">

        <div class="section-heading reveal">
          <p class="section-label">ACADEMIC &amp; FOCUS</p>
          <h2>Education &amp; Interests</h2>
        </div>

        <div class="edu-interests-grid reveal">
          <div class="education-card">
            <span class="edu-badge">2023 – 2028 (Expected)</span>
            <h3>Bachelor of Science in Computer Engineering</h3>
            <p class="university">Bahir Dar University</p>
            <p>Fourth-Year Student · Bahir Dar, Ethiopia</p>
          </div>

          <div id="interests" class="interests-card">
            <h3>Areas of Interest</h3>
            <div class="interests-list">
              <span
                v-for="interest in interests"
                :key="interest"
              >
                {{ interest }}
              </span>
            </div>
          </div>
        </div>

      </section>

      <!-- Contact Section -->
      <section id="contact" class="section section-alt">

        <div class="section-heading reveal">
          <p class="section-label">LET'S CONNECT</p>
          <h2>Contact Me</h2>
        </div>

        <div class="contact-card reveal">

          <p>
            I am interested in software development opportunities and
            collaborating on meaningful projects. Send a message below
            or reach out directly.
          </p>

          <div class="contact-details">

            <div class="contact-info-list">
              <div v-for="item in contactItems" :key="item.label" class="contact-item">
                <h3>{{ item.label }}</h3>
                <a
                  v-if="item.href"
                  :href="item.href"
                  :target="item.external ? '_blank' : undefined"
                  :rel="item.external ? 'noopener noreferrer' : undefined"
                >
                  {{ item.text }}
                </a>
                <p v-else>{{ item.text }}</p>
              </div>
            </div>

            <form
              class="contact-form"
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              @submit.prevent="handleContactSubmit"
            >
              <input type="hidden" name="form-name" value="contact" />

              <p class="honeypot-field" hidden>
                <label>
                  Leave this field empty
                  <input v-model="form.botField" name="bot-field" type="text" />
                </label>
              </p>

              <div class="form-field">
                <label for="contact-name">Name</label>
                <input
                  id="contact-name"
                  v-model="form.name"
                  type="text"
                  name="name"
                  autocomplete="name"
                  maxlength="100"
                  placeholder="Your name"
                  required
                />
              </div>

              <div class="form-field">
                <label for="contact-email">Email</label>
                <input
                  id="contact-email"
                  v-model="form.email"
                  type="email"
                  name="email"
                  autocomplete="email"
                  maxlength="200"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div class="form-field">
                <label for="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  v-model="form.message"
                  name="message"
                  rows="5"
                  maxlength="5000"
                  placeholder="Write your message..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                class="btn primary-btn submit-btn"
                :disabled="formStatus === 'submitting'"
              >
                {{ formStatus === 'submitting' ? 'Sending...' : 'Send Message' }}
              </button>

              <p
                v-if="formStatus === 'success'"
                class="form-status success"
                role="status"
                aria-live="polite"
              >
                Thank you! Your message has been sent.
              </p>
              <p
                v-else-if="formStatus === 'error'"
                class="form-status error"
                role="status"
                aria-live="polite"
              >
                Unable to send right now. Please email yonasdese8315@gmail.com.
              </p>
            </form>

          </div>

        </div>

      </section>

    </main>

    <!-- Footer -->
    <footer class="footer">
      <p>
        © {{ currentYear }} Yonas Dessie. All rights reserved.
      </p>

      <a href="#home">Back to top ↑</a>
    </footer>

  </div>
</template>
