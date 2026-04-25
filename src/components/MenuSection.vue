<template>
  <section id="menu" class="relative overflow-hidden" style="background:#0a0a0a;">

    <!-- ── GRID CON PIZZAS PNG ── -->
    <div class="relative py-20 px-5 md:px-10">
      <div class="absolute inset-0"
           :style="`background-image:url('${patron}');background-size:260px;background-repeat:repeat;`"></div>
      <div class="absolute inset-0"
           style="background:rgba(10,10,10,0.72);backdrop-filter:blur(1px);"></div>
      <div class="absolute inset-0 pointer-events-none"
           style="background:radial-gradient(ellipse at center,rgba(192,41,43,0.08) 0%,transparent 65%);"></div>

      <div class="relative z-10 max-w-[1100px] mx-auto">
        <div v-reveal class="text-center mb-14">
          <h2 class="font-['Oswald'] text-[0.75rem] tracking-[6px] uppercase text-[#C9A84C]">
            ¡Conoce nuestro maestro menú!
          </h2>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
          <div v-for="(pizza, i) in featuredPizzas" :key="pizza.name"
               v-reveal="{ delay: i * 80 }"
               class="group flex flex-col items-center text-center cursor-default">
            <div class="w-44 h-44 md:w-52 md:h-52 transition-transform duration-500 group-hover:-translate-y-3 group-hover:drop-shadow-[0_12px_32px_rgba(192,41,43,0.4)]">
              <img :src="pizza.img" :alt="pizza.name" class="w-full h-full object-contain" />
            </div>
            <h3 class="font-['Oswald'] text-[0.8rem] tracking-[3px] uppercase text-white mt-4 mb-1">{{ pizza.name }}</h3>
            <p class="text-[0.78rem] text-white/45 leading-snug max-w-[220px]">{{ pizza.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- ── LISTA COMPLETA ── -->
    <div class="relative px-5 md:px-10 pb-20" style="background:#0d0d0d;">
      <div class="absolute inset-0 pointer-events-none"
           style="background:radial-gradient(ellipse at top,rgba(192,41,43,0.06) 0%,transparent 55%);"></div>

      <div class="relative max-w-[760px] mx-auto pt-14">
        <div v-reveal class="text-center mb-10">
          <span class="font-['Oswald'] text-[0.6rem] tracking-[5px] uppercase text-[#C0292B]">· Carta completa ·</span>
          <h2 class="font-['Playfair_Display'] italic text-[clamp(2rem,5vw,3rem)] text-white mt-1">Menú</h2>
        </div>

        <div class="flex flex-col gap-3">
          <div v-for="(pizza, i) in allPizzas" :key="pizza.name"
               v-reveal="{ delay: i * 50 }"
               class="group rounded-2xl overflow-hidden transition-all duration-300"
               style="background:rgba(255,255,255,0.04);backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,0.07);box-shadow:0 4px 20px rgba(0,0,0,0.35);"
               @mouseenter="e => { e.currentTarget.style.borderColor='rgba(192,41,43,0.4)'; e.currentTarget.style.transform='translateX(4px)'; }"
               @mouseleave="e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.transform='translateX(0)'; }">
            <div class="px-5 py-2 flex items-center justify-between"
                 style="background:rgba(192,41,43,0.12);border-bottom:1px solid rgba(192,41,43,0.18);">
              <span class="font-['Oswald'] text-[0.72rem] tracking-[3px] uppercase text-white/75">{{ pizza.name }}</span>
              <span class="text-[#C0292B] text-xs opacity-40">✦</span>
            </div>
            <div class="flex items-center gap-4 px-5 py-4">
              <div class="w-14 h-14 min-w-[3.5rem] rounded-full overflow-hidden flex-shrink-0"
                   style="border:1px solid rgba(192,41,43,0.2);">
                <img :src="pizza.img" :alt="pizza.name" class="w-full h-full object-cover" />
              </div>
              <p class="text-[0.85rem] text-white/40 leading-snug">{{ pizza.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup>
import patron        from '@/assets/1.Index/fondo/patron-LOW.jpg'
import imgMargherita from '@/assets/1.Index/pizzas/margarita.png'
import imgPepperoni  from '@/assets/1.Index/pizzas/peperoni.png'
import imgBlanca     from '@/assets/1.Index/pizzas/pizza blanca.png'
import imgHawaiana   from '@/assets/1.Index/pizzas/hawaiana.png'
import imgMarinera   from '@/assets/1.Index/pizzas/PIZZA-MARINERA.png'
import imgVegetales  from '@/assets/1.Index/pizzas/vegetariana.png'

const featuredPizzas = [
  { name: 'Pizza Margherita', img: imgMargherita, desc: 'Rodajas de tomate, albahaca y aceite de olivo' },
  { name: 'Pizza Blanca',     img: imgBlanca,     desc: 'Aceite de olivo perfumado con romero y ajo tostado' },
  { name: 'Pizza Marinera',   img: imgMarinera,   desc: 'Con anchoas y/o mejillones' },
  { name: 'Pepperoni',        img: imgPepperoni,  desc: 'Salsa de tomate, queso mozzarella y pepperoni' },
  { name: 'Vegetales',        img: imgVegetales,  desc: 'Chile morrón, cebolla morada y aceitunas' },
  { name: 'Hawaiana',         img: imgHawaiana,   desc: 'Salsa de tomate, mozzarella, jamón de pavo y piña' },
]

const allPizzas = [
  { name: 'Pizza Margherita', img: imgMargherita, desc: 'Rodajas de tomate, albahaca y aceite de olivo' },
  { name: 'Pepperoni',        img: imgPepperoni,  desc: 'Salsa de tomate, queso mozzarella y pepperoni' },
  { name: 'Pizza Blanca',     img: imgBlanca,     desc: 'Aceite de olivo con romero, ajo tostado y parmesano' },
  { name: 'Hawaiana',         img: imgHawaiana,   desc: 'Salsa de tomate, mozzarella, jamón de pavo, piña y tocino' },
  { name: 'Pizza Marinera',   img: imgMarinera,   desc: 'Con anchoas y/o mejillones' },
  { name: 'Vegetales',        img: imgVegetales,  desc: 'Chile morrón, cebolla morada y aceitunas' },
  { name: 'Pizza Dulce',      img: imgMargherita, desc: '(Pizza de postre) Mermelada de fresa con mozzarella' },
  { name: 'Champiñones',      img: imgVegetales,  desc: 'Champiñones, aceitunas negras y jamón de pavo' },
  { name: 'Camarón',          img: imgMarinera,   desc: 'Salsa de tomate, mozzarella, camarón, cebolla y perejil' },
  { name: 'Jamón',            img: imgHawaiana,   desc: 'Salsa de tomate, queso mozzarella y jamón de pavo' },
  { name: 'Meat Lovers',      img: imgPepperoni,  desc: 'Pepperoni, salchicha italiana y tocino' },
]
</script>
