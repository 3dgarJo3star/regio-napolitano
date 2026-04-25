<template>
  <section id="descripcion" class="relative overflow-hidden py-24 px-5 md:px-10" style="background:#0d0d0d;">

    <!-- Ambient -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-1/3 left-0 w-[500px] h-[500px] rounded-full"
           style="background:radial-gradient(ellipse,rgba(192,41,43,0.08) 0%,transparent 65%);filter:blur(80px);"></div>
      <div class="absolute bottom-1/3 right-0 w-[500px] h-[500px] rounded-full"
           style="background:radial-gradient(ellipse,rgba(30,86,49,0.07) 0%,transparent 65%);filter:blur(80px);"></div>
    </div>

    <div class="relative z-10 max-w-[1060px] mx-auto">
      <!-- Header -->
      <div v-reveal class="text-center mb-16">
        <span class="font-['Oswald'] text-[0.6rem] tracking-[5px] uppercase text-[#C0292B]">· Quiénes Somos ·</span>
        <h2 class="font-['Playfair_Display'] italic text-[clamp(2.4rem,6vw,4rem)] text-white mt-1">Descripción</h2>
        <div class="w-14 h-[3px] mx-auto mt-5 rounded-full"
             style="background:linear-gradient(to right,#1E5631,white,#C0292B);"></div>
      </div>

      <!-- Blocks -->
      <div class="flex flex-col gap-8">
        <div v-for="(block, i) in blocks" :key="i"
             class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">

          <!-- Photo -->
          <div v-reveal="{ delay: 0, direction: i % 2 === 0 ? 'left' : 'right' }"
               class="rounded-3xl overflow-hidden min-h-[280px] relative"
               :class="i % 2 !== 0 ? 'md:order-2' : ''"
               style="border:1px solid rgba(255,255,255,0.07);box-shadow:0 8px 40px rgba(0,0,0,0.5);">
            <img :src="block.img" :alt="block.label"
                 class="w-full h-full object-cover absolute inset-0" />
            <div class="absolute inset-0"
                 style="background:linear-gradient(135deg,rgba(0,0,0,0.3) 0%,rgba(192,41,43,0.1) 100%);"></div>
            <div class="absolute bottom-5 left-5 font-['Oswald'] text-[0.6rem] tracking-[4px] uppercase text-white/40 z-10">
              {{ block.label }}
            </div>
            <!-- corner deco -->
            <div class="absolute top-4 left-4 w-5 h-5 z-10"
                 style="border-top:1px solid rgba(192,41,43,0.5);border-left:1px solid rgba(192,41,43,0.5);border-top-left-radius:4px;"></div>
            <div class="absolute bottom-4 right-4 w-5 h-5 z-10"
                 style="border-bottom:1px solid rgba(192,41,43,0.5);border-right:1px solid rgba(192,41,43,0.5);border-bottom-right-radius:4px;"></div>
          </div>

          <!-- Text card -->
          <div v-reveal="{ delay: 150, direction: i % 2 === 0 ? 'right' : 'left' }"
               class="rounded-3xl p-8 md:p-10 flex flex-col justify-center"
               :class="i % 2 !== 0 ? 'md:order-1' : ''"
               style="background:rgba(192,41,43,0.07);backdrop-filter:blur(28px) saturate(150%);-webkit-backdrop-filter:blur(28px) saturate(150%);border:1px solid rgba(192,41,43,0.18);box-shadow:0 8px 40px rgba(0,0,0,0.45),inset 0 1px 0 rgba(255,255,255,0.05);">
            <div class="w-8 h-[2px] bg-[#C0292B] mb-5 rounded-full"></div>
            <p class="text-white/65 leading-[1.95] text-[0.9rem] mb-4">{{ block.text }}</p>
            <p class="text-white/30 text-[0.78rem] italic leading-relaxed pt-4"
               style="border-top:1px solid rgba(255,255,255,0.06);">
              {{ block.nota }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import imgDesc  from '@/assets/1.Index/descripcion/_DSC8920.jpg'
import imgDesc2 from '@/assets/1.Index/carusel de imagenes/_DSC8892.jpg'

const blocks = [
  {
    label: 'Tradición Italiana',
    img: imgDesc,
    text: 'Nuestras pizzas se elaboran con ingredientes frescos y de primera calidad, seleccionados cuidadosamente para ofrecer una opción más saludable que las cadenas de comida rápida. Cada pizza es preparada con amor y dedicación, siguiendo las recetas tradicionales italianas adaptadas a los sabores locales.',
    nota: 'Historia del negocio, inspiración italiana y compromiso con la calidad artesanal.',
  },
  {
    label: 'Horno de Leña',
    img: imgDesc2,
    text: 'Desde nuestros inicios hemos mejorado constantemente nuestros procesos y recetas. Nuestro horno de leña aporta ese toque inigualable que distingue a una pizza artesanal auténtica. Cada bocado es una experiencia única que combina tradición, sabor y pasión.',
    nota: 'Notas del dueño: experiencia personal, inspiración y crecimiento del negocio.',
  },
]
</script>
