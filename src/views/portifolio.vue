<template>
  <div class="relative min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-950 text-white overflow-hidden">

    <!-- BACKGROUND -->
    <div class="fixed inset-0 -z-20">
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div
        v-for="n in 30"
        :key="n"
        class="absolute rounded-full animate-pulse"
        :style="{
          width: Math.random() * 100 + 20 + 'px',
          height: Math.random() * 100 + 20 + 'px',
          top: Math.random() * 100 + '%',
          left: Math.random() * 100 + '%',
          background: `radial-gradient(circle, rgba(99,102,241,${0.05 + Math.random() * 0.1}) 0%, transparent 70%)`,
          animationDuration: `${5 + Math.random() * 10}s`
        }"
      />
    </div>

    <main class="relative z-10">

      <!-- HEADER -->
      <MyHeader />

      <!-- HERO -->
      <section class="min-h-screen flex items-center px-6 pt-24">
        <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <!-- LEFT -->
          <div class="space-y-6">

            

            <h1 class="text-5xl md:text-7xl font-bold leading-tight">
              Hi, I'm
              <span class="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
                Y. Robe
              </span>
            </h1>

            <p class="text-xl text-gray-400 max-w-xl">
              Full-Stack Developer building modern, scalable, and elegant digital solutions.
            </p>

            <!-- BUTTONS -->
            <div class="flex flex-wrap gap-4">
              <button
                @click="downloadCV"
                class="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl
                       hover:scale-105 duration-300 shadow-lg"
              >
                Download CV
              </button>

              <button
                @click="scrollToContact"
                class="px-8 py-4 bg-white/5 border border-white/10 rounded-xl
                       hover:bg-white/10 duration-300"
              >
                Let's Connect
              </button>
            </div>

            <!-- ABOUT ME -->
            <div
              class="mt-6 max-w-xl rounded-2xl border border-white/10 bg-white/5 p-6
                     backdrop-blur-xl transition-all duration-500
                     hover:border-indigo-400/40 hover:bg-white/10
                     hover:shadow-xl hover:shadow-indigo-500/20"
            >
              <h2
                class="text-3xl font-bold mb-3 text-transparent bg-clip-text
                       bg-gradient-to-r from-indigo-400 to-purple-500"
              >
                About Me
              </h2>

              <p class="text-gray-300 leading-relaxed">
                I am a <span class="text-indigo-400 font-semibold">Jimma University graduate</span>
                and a passionate full-stack developer with strong experience in building
                modern web applications. I specialize in
                <span class="text-indigo-400">Vue.js, FastAPI, PHP</span>,
                and database design, focusing on scalable and user-friendly solutions.
              </p>
            </div>
          </div>

          <!-- RIGHT (IMAGE) -->
          <div class="relative w-96 h-96 mx-auto">
            <div class="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600
                        rounded-full blur-3xl opacity-30 animate-pulse"></div>

            <div class="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10">
              <img
                :src="profileImage"
                alt="Y. Robe"
                class="w-full h-full object-cover hover:scale-110 duration-700"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- PROJECTS -->
      <div class="-mt-16">
        <MyCards />
      </div>

      <!-- SKILLS -->
      <section id="skills" class="-mt-16 py-20 px-6">
        <div class="max-w-7xl mx-auto text-center">

          <h2 class="text-5xl font-bold mb-12">
            My <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Skills</span>
          </h2>

          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div
              v-for="skill in skills"
              :key="skill.name"
              class="group relative rounded-2xl border border-white/10 bg-white/5 p-8
                     backdrop-blur-xl transition-all duration-500
                     hover:-translate-y-3 hover:border-indigo-400/40
                     hover:shadow-2xl hover:shadow-indigo-500/30"
            >
              <!-- Glow -->
              <div
                class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                       transition duration-500 bg-gradient-to-br
                       from-indigo-500/20 to-purple-600/20 blur-xl -z-10"
              ></div>

              <div class="text-4xl mb-4 transition-transform duration-500
                          group-hover:scale-125 group-hover:rotate-6">
                {{ skill.icon }}
              </div>

              <h3 class="text-xl font-bold mb-2 group-hover:text-indigo-400 duration-300">
                {{ skill.name }}
              </h3>

              <p class="text-gray-400 text-sm leading-relaxed">
                {{ skill.desc }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section id="contact" class="-mt-16 py-24 px-6">
        <div class="max-w-3xl mx-auto text-center">

          <h2 class="text-5xl font-bold mb-6">
            Let’s <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Connect</span>
          </h2>

          <form @submit.prevent="submitForm" class="space-y-6 mt-10">
            <input v-model="form.name" placeholder="Your Name" class="input" />
            <input v-model="form.email" placeholder="Email Address" class="input" />
            <textarea v-model="form.message" rows="5" placeholder="Message" class="input"></textarea>

            <button
              type="submit"
              class="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600
                     rounded-xl font-semibold hover:scale-105 duration-300 shadow-lg"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      <!-- FOOTER -->
      <MyFooter />
    </main>
  </div>
</template>

<script>
import MyHeader from '../components/MyHeader.vue'
import MyFooter from '../components/MyFooter.vue'
import MyCards from '../components/MyCards.vue'
import profileImage from '../assets/images/myImages/profile.png'

export default {
  name: 'Portfolio',
  components: { MyHeader, MyFooter, MyCards },
  data() {
    return {
      profileImage,
      form: { name: '', email: '', message: '' },
      skills: [
        { name: 'HTML5', icon: '🧱', desc: 'Semantic & accessible web structure' },
        { name: 'CSS3 & Tailwind', icon: '🎨', desc: 'Responsive & modern UI design' },
        { name: 'JavaScript', icon: '⚡', desc: 'Dynamic & interactive web apps' },
        { name: 'Vue.js', icon: '🟢', desc: 'SPA development with Vue 3 & Vite' },
        { name: 'PHP', icon: '🐘', desc: 'Backend systems & APIs' },
        { name: 'FastAPI', icon: '🚀', desc: 'High-performance Python APIs' },
        { name: 'MySQL & PostgreSQL', icon: '🗄️', desc: 'Relational database design' },
        { name: 'Power BI', icon: '📊', desc: 'Data analytics & visualization' }
      ]
    }
  },
  methods: {
    downloadCV() {
      alert('Downloading CV...')
    },
    scrollToContact() {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
    },
    submitForm() {
      alert('Message sent successfully!')
      this.form = { name: '', email: '', message: '' }
    }
  }
}
</script>

<style scoped>
.input {
  width: 100%;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.75rem;
  color: white;
}
.input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}
</style>
