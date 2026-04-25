<template>
  <section id="inicio" class="min-h-screen pt-[68px] relative overflow-hidden" style="background:#0a0a0a;">

    <div class="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
         style="background:radial-gradient(ellipse,rgba(192,41,43,0.12) 0%,transparent 70%);filter:blur(40px);"></div>
    <div class="absolute top-40 left-[10%] w-[300px] h-[300px] rounded-full pointer-events-none"
         style="background:radial-gradient(ellipse,rgba(30,86,49,0.08) 0%,transparent 70%);filter:blur(60px);"></div>

    <div class="w-full h-[4px]"
         style="background:linear-gradient(to right,#1E5631 33.3%,rgba(255,255,255,0.85) 33.3% 66.6%,#C0292B 66.6%);"></div>

    <!-- Brand -->
    <div class="relative flex flex-col items-center text-center pt-14 pb-10 px-[5%] z-10">
      <div v-reveal="{ delay: 0 }"
           class="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 overflow-hidden"
           style="background:rgba(192,41,43,0.15);border:1px solid rgba(192,41,43,0.35);backdrop-filter:blur(12px);box-shadow:0 0 32px rgba(192,41,43,0.25);">
        🍕
      </div>
      <h1 v-reveal="{ delay: 100 }"
          class="font-['Oswald'] text-[clamp(2.6rem,7vw,5rem)] tracking-[10px] uppercase text-white leading-none">
        Regio <span style="color:#C0292B;text-shadow:0 0 40px rgba(192,41,43,0.5);">Napolitana</span>
      </h1>
      <div v-reveal="{ delay: 200 }" class="flex items-center gap-3 mt-3">
        <div class="w-12 h-[1px]" style="background:linear-gradient(to right,transparent,rgba(192,41,43,0.5));"></div>
        <p class="font-['Oswald'] text-[0.65rem] tracking-[6px] uppercase text-white/35">Horno de Leña · Pizzas Artesanales</p>
        <div class="w-12 h-[1px]" style="background:linear-gradient(to left,transparent,rgba(192,41,43,0.5));"></div>
      </div>
    </div>

    <!-- Carousel -->
    <div v-reveal="{ delay: 100, distance: 40 }" class="relative z-10">
      <HeroCarousel />
    </div>

    <div class="h-20 md:h-28" style="background:linear-gradient(to bottom,#0a0a0a,#0d0d0d);"></div>

    <!-- Description -->
    <div class="relative z-10 px-5 md:px-10 pb-16">
      <div class="absolute inset-0 pointer-events-none overflow-hidden">
        <div class="absolute top-0 right-[20%] w-[500px] h-[500px] rounded-full"
             style="background:radial-gradient(ellipse,rgba(192,41,43,0.09) 0%,transparent 65%);filter:blur(60px);"></div>
        <div class="absolute bottom-0 left-[10%] w-[400px] h-[400px] rounded-full"
             style="background:radial-gradient(ellipse,rgba(30,86,49,0.07) 0%,transparent 65%);filter:blur(80px);"></div>
      </div>

      <div class="relative max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div v-reveal="{ delay: 0, direction: 'left' }"
             class="rounded-3xl p-8 md:p-10 flex flex-col justify-center"
             style="background:rgba(255,255,255,0.04);backdrop-filter:blur(28px) saturate(180%);-webkit-backdrop-filter:blur(28px) saturate(180%);border:1px solid rgba(255,255,255,0.08);box-shadow:0 8px 40px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.06);">
          <span class="font-['Oswald'] text-[0.6rem] tracking-[5px] text-[#C0292B] uppercase mb-4 block">· Nuestra Historia ·</span>
          <h2 class="font-['Playfair_Display'] italic text-[clamp(1.6rem,3vw,2.4rem)] text-white mb-5 leading-snug">
            Descubre el verdadero sabor de una pizza artesanal.
          </h2>
          <p class="text-white/50 leading-[1.9] text-[0.88rem] mb-3">
            Nuestras pizzas se preparan al momento con ingredientes frescos y de calidad,
            ofreciendo una opción más saludable. Cada una se hornea en un horno de piedra
            para un resultado auténtico e inigualable.
          </p>
          <p class="text-white/50 leading-[1.9] text-[0.88rem] mb-8">
            Conoce nuestro proceso y vive la experiencia de una pizza real, con sabor
            desde el primer momento.
          </p>
          <a href="#descripcion"
             class="self-start inline-flex items-center gap-2 font-['Oswald'] text-[0.75rem] tracking-[3px] uppercase text-white px-7 py-3 rounded-xl no-underline transition-all duration-300"
             style="background:rgba(192,41,43,0.8);border:1px solid rgba(192,41,43,0.6);box-shadow:0 4px 24px rgba(192,41,43,0.35);backdrop-filter:blur(8px);"
             @mouseenter="e => { e.currentTarget.style.background='rgba(139,26,27,0.9)'; e.currentTarget.style.transform='translateY(-2px)'; }"
             @mouseleave="e => { e.currentTarget.style.background='rgba(192,41,43,0.8)'; e.currentTarget.style.transform='translateY(0)'; }">
            Descubre más &nbsp;→
          </a>
        </div>

        <div v-reveal="{ delay: 150, direction: 'right' }"
             class="hidden md:flex relative rounded-3xl overflow-hidden items-center justify-center min-h-[280px]"
             style="border:1px solid rgba(255,255,255,0.07);box-shadow:0 8px 40px rgba(0,0,0,0.5);">
          <img :src="heroImg" alt="Pizza artesanal" class="w-full h-full object-cover absolute inset-0" />
          <div class="absolute inset-0"
               style="background:linear-gradient(135deg,rgba(0,0,0,0.4) 0%,rgba(192,41,43,0.15) 100%);"></div>
          <div class="absolute top-4 left-4 w-6 h-6 z-10"
               style="border-top:1px solid rgba(192,41,43,0.6);border-left:1px solid rgba(192,41,43,0.6);border-top-left-radius:6px;"></div>
          <div class="absolute bottom-4 right-4 w-6 h-6 z-10"
               style="border-bottom:1px solid rgba(192,41,43,0.6);border-right:1px solid rgba(192,41,43,0.6);border-bottom-right-radius:6px;"></div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup>
import HeroCarousel from './HeroCarousel.vue'
import heroImg from '@/assets/1.Index/descripcion/_DSC8920.jpg'
</script>
