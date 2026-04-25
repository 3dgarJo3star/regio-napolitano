<template>
  <div class="relative w-full max-w-[980px] mx-auto px-5 md:px-10">
    <div class="relative rounded-3xl overflow-hidden"
         style="border:1px solid rgba(192,41,43,0.4);box-shadow:0 0 80px rgba(192,41,43,0.18),0 0 0 1px rgba(255,255,255,0.04);">

      <!-- Track: todo en un solo :style para evitar conflictos de merge -->
      <div :style="trackStyle">
        <div v-for="(slide, i) in slides" :key="i"
             class="relative flex-shrink-0"
             style="min-width:100%;height:360px;"
             :style="{ height: 'clamp(300px, 44vw, 440px)' }">
          <img :src="slide.img"
               :alt="slide.name"
               :fetchpriority="i === 0 ? 'high' : 'low'"
               decoding="async"
               class="absolute inset-0 w-full h-full object-cover" />
          <div class="absolute inset-0 pointer-events-none"
               style="background:linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 55%);"></div>
          <p class="absolute bottom-8 left-0 right-0 text-center font-['Oswald'] tracking-[5px] text-[0.72rem] uppercase text-white/55">
            {{ slide.name }}
          </p>
        </div>
      </div>

      <!-- Botones prev / next -->
      <button @click="manualMove(-1)" aria-label="Anterior"
              class="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white text-xl select-none"
              style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.15);">‹</button>
      <button @click="manualMove(1)" aria-label="Siguiente"
              class="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white text-xl select-none"
              style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.15);">›</button>

      <!-- Dots -->
      <div class="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 px-4 py-2 rounded-full"
           style="background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.08);">
        <button v-for="(_, i) in slides" :key="i"
                @click="manualGoTo(i)"
                class="rounded-full border-0 cursor-pointer transition-all duration-300"
                :style="i === current
                  ? 'width:20px;height:6px;background:#C0292B;box-shadow:0 0 8px rgba(192,41,43,0.7)'
                  : 'width:6px;height:6px;background:rgba(255,255,255,0.28)'" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

import img1 from '@/assets/1.Index/carusel de imagenes/_DSC8881.jpg'
import img2 from '@/assets/1.Index/carusel de imagenes/_DSC8883.jpg'
import img3 from '@/assets/1.Index/carusel de imagenes/_DSC8885.jpg'
import img4 from '@/assets/1.Index/carusel de imagenes/_DSC8886.jpg'
import img5 from '@/assets/1.Index/carusel de imagenes/_DSC8892.jpg'
import img6 from '@/assets/1.Index/carusel de imagenes/_DSC8959.jpg'
import img7 from '@/assets/1.Index/carusel de imagenes/_DSC8960.jpg'

const slides = [
  { img: img1, name: 'Pizza Artesanal' },
  { img: img2, name: 'Horno de Leña' },
  { img: img3, name: 'Ingredientes Frescos' },
  { img: img4, name: 'Sabor Italiano' },
  { img: img5, name: 'Tradición Napolitana' },
  { img: img6, name: 'Regio Napolitana' },
  { img: img7, name: 'Pizzería Artesanal' },
]

const current = ref(0)
const animating = ref(false)
let interval = null

// Un solo objeto :style para el track — sin conflictos de merge
const trackStyle = computed(() => ({
  display: 'flex',
  willChange: 'transform',
  transform: `translate3d(-${current.value * 100}%, 0, 0)`,
  transition: animating.value
    ? 'transform 0.38s cubic-bezier(0.25, 1, 0.5, 1)'
    : 'none',
}))

function goTo(n) {
  if (animating.value) return
  animating.value = true
  current.value = (n + slides.length) % slides.length
  setTimeout(() => { animating.value = false }, 400)
}

function move(dir) { goTo(current.value + dir) }

function resetInterval() {
  clearInterval(interval)
  interval = setInterval(() => move(1), 4500)
}

function manualGoTo(n) { goTo(n); resetInterval() }
function manualMove(dir) { move(dir); resetInterval() }

// Precarga todas las imágenes para que el cambio sea instantáneo
function preload() {
  slides.forEach(s => { const img = new Image(); img.src = s.img })
}

onMounted(() => {
  preload()
  interval = setInterval(() => move(1), 4500)
})
onUnmounted(() => clearInterval(interval))
</script>
