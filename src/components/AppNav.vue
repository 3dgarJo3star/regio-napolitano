<template>
  <nav class="fixed top-0 w-full z-50 h-[68px] flex items-center justify-between px-6 md:px-10"
       style="background: rgba(10,10,10,0.55); backdrop-filter: blur(24px) saturate(180%); -webkit-backdrop-filter: blur(24px) saturate(180%); border-bottom: 1px solid rgba(255,255,255,0.08); box-shadow: 0 1px 40px rgba(192,41,43,0.12);">

    <!-- Logo -->
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-full flex items-center justify-center text-xl"
           style="background: rgba(192,41,43,0.25); border: 1px solid rgba(192,41,43,0.5); box-shadow: 0 0 16px rgba(192,41,43,0.3);">
        🍕
      </div>
      <span class="font-['Oswald'] text-[1rem] tracking-[3px] text-white uppercase">
        Regio <span class="text-[#C0292B]">Napolitano</span>
      </span>
    </div>

    <!-- Desktop links -->
    <ul class="hidden md:flex list-none gap-1">
      <li v-for="link in links" :key="link.href">
        <a :href="link.href"
           class="block text-white/50 no-underline font-['Oswald'] text-[0.72rem] tracking-[2px] uppercase px-4 py-2 rounded-lg transition-all duration-200 hover:text-white"
           style="hover:background: rgba(255,255,255,0.08)"
           @mouseenter="e => e.target.style.background='rgba(255,255,255,0.08)'"
           @mouseleave="e => e.target.style.background='transparent'">
          {{ link.label }}
        </a>
      </li>
    </ul>

    <!-- Mobile burger -->
    <button class="md:hidden text-white/70 hover:text-white transition-colors" @click="mobileOpen = !mobileOpen">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
      </svg>
    </button>

    <!-- Mobile menu -->
    <Transition name="slide">
      <div v-if="mobileOpen"
           class="absolute top-[68px] left-0 w-full md:hidden"
           style="background: rgba(10,10,10,0.85); backdrop-filter: blur(24px); border-bottom: 1px solid rgba(255,255,255,0.08);">
        <ul class="list-none py-2">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" @click="mobileOpen = false"
               class="block text-white/60 hover:text-white no-underline font-['Oswald'] text-[0.8rem] tracking-[2px] uppercase px-6 py-3 hover:bg-white/5 transition-colors">
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
const mobileOpen = ref(false)
const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#menu', label: 'Menú' },
  { href: '#descripcion', label: 'Descripción' },
  { href: '#contacto', label: 'Contacto' },
]
</script>

<style scoped>
.slide-enter-active, .slide-leave-active { transition: opacity 0.2s, transform 0.2s; }
.slide-enter-from, .slide-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
