<template>
  <footer class="relative overflow-hidden py-10 px-5 text-center" style="background:#070707;border-top:1px solid rgba(255,255,255,0.06);">
    <div class="absolute inset-0 pointer-events-none"
         style="background:radial-gradient(ellipse at bottom center,rgba(192,41,43,0.07) 0%,transparent 60%);"></div>
    <div v-reveal="{ delay: 0, distance: 16 }" class="relative z-10">
      <div class="flex items-center justify-center gap-3 mb-4">
        <div class="w-8 h-8 rounded-xl flex items-center justify-center text-lg"
             style="background:rgba(192,41,43,0.15);border:1px solid rgba(192,41,43,0.25);">🍕</div>
        <span class="font-['Oswald'] text-[0.85rem] tracking-[3px] uppercase text-white/50">
          Regio <span class="text-[#C0292B]/70">Napolitano</span>
        </span>
      </div>
      <div class="w-12 h-[2px] mx-auto mb-4 rounded-full"
           style="background:linear-gradient(to right,#1E5631,rgba(255,255,255,0.5),#C0292B);"></div>
      <p class="text-white/25 text-[0.75rem] font-['Lato'] mb-1">
        © 2025 Regio Napolitano · Pizzería Italiana · Monterrey, N.L.
      </p>
      <p class="text-white/15 text-[0.7rem]">Hecho con ❤️ en México</p>
    </div>
  </footer>
</template>
