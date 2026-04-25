<template>
  <section id="contacto" class="relative overflow-hidden py-24 px-5 md:px-10" style="background:#0a0a0a;">

    <!-- Ambient -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full"
           style="background:radial-gradient(ellipse,rgba(192,41,43,0.1) 0%,transparent 65%);filter:blur(60px);"></div>
      <div class="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full"
           style="background:radial-gradient(ellipse,rgba(30,86,49,0.07) 0%,transparent 65%);filter:blur(80px);"></div>
    </div>

    <div class="relative z-10 max-w-[1100px] mx-auto">
      <!-- Header -->
      <div v-reveal class="mb-14">
        <span class="font-['Oswald'] text-[0.6rem] tracking-[5px] uppercase text-[#C0292B]">· Visítanos ·</span>
        <h2 class="font-['Playfair_Display'] italic text-[clamp(2.4rem,6vw,4rem)] text-white mt-1">Encuéntranos</h2>
      </div>

      <!-- Cards grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div v-for="(card, i) in cards" :key="card.title"
             v-reveal="{ delay: i * 100 }"
             class="rounded-3xl p-7 flex flex-col gap-5 transition-all duration-400"
             style="background:rgba(255,255,255,0.04);backdrop-filter:blur(28px) saturate(160%);border:1px solid rgba(255,255,255,0.07);box-shadow:0 8px 32px rgba(0,0,0,0.45);"
             @mouseenter="e => { e.currentTarget.style.borderColor='rgba(192,41,43,0.35)'; e.currentTarget.style.boxShadow='0 16px 48px rgba(192,41,43,0.14)'; e.currentTarget.style.transform='translateY(-4px)'; }"
             @mouseleave="e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(0,0,0,0.45)'; e.currentTarget.style.transform='translateY(0)'; }">

          <!-- Icon -->
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl self-start"
               style="background:rgba(192,41,43,0.15);border:1px solid rgba(192,41,43,0.25);box-shadow:0 0 20px rgba(192,41,43,0.15);">
            {{ card.icon }}
          </div>

          <div class="flex flex-col gap-2 flex-1">
            <h4 class="font-['Oswald'] tracking-[2px] uppercase text-[0.75rem] text-white/70">{{ card.title }}</h4>
            <p class="text-[0.85rem] text-white/40 leading-relaxed">{{ card.text }}</p>
          </div>

          <span v-if="card.badge"
                class="self-start font-['Oswald'] text-[0.65rem] tracking-[3px] uppercase px-3 py-1.5 rounded-lg"
                style="background:rgba(201,168,76,0.15);border:1px solid rgba(201,168,76,0.3);color:#C9A84C;">
            {{ card.badge }}
          </span>

          <a v-if="card.wa" :href="card.wa" target="_blank"
             class="self-start inline-flex items-center gap-2 font-['Oswald'] text-[0.72rem] tracking-[2px] uppercase text-white px-5 py-2.5 rounded-xl no-underline transition-all duration-200"
             style="background:rgba(37,211,102,0.2);border:1px solid rgba(37,211,102,0.3);box-shadow:0 4px 16px rgba(37,211,102,0.1);"
             @mouseenter="e => e.currentTarget.style.background='rgba(37,211,102,0.35)'"
             @mouseleave="e => e.currentTarget.style.background='rgba(37,211,102,0.2)'">
            <span>💬</span> WhatsApp
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const cards = [
  {
    icon: '📍',
    title: 'Lugar / Área',
    text: 'Lugar, área por donde se encuentra, mercados y demás eventos donde puedas encontrarnos.',
  },
  {
    icon: '📅',
    title: 'Eventos Especiales',
    text: 'Eventos semanales o por año como Expo Tu Boda.',
    badge: 'EXPO TU BODA',
  },
  {
    icon: '💬',
    title: 'WhatsApp',
    text: 'Número de teléfono, horarios y atención personalizada.',
    wa: 'https://wa.me/528180000000',
  },
]
</script>
