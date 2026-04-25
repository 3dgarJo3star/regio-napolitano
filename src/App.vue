<template>
  <div class="min-h-screen text-white" style="background:#0a0a0a;">
    <AppNav />
    <HeroSection />
    <MenuSection />
    <DescripcionSection />
    <ContactoSection />
    <AppFooter />
  </div>
</template>

<script setup>
import AppNav from '@/components/AppNav.vue'
import HeroSection from '@/components/HeroSection.vue'
import MenuSection from '@/components/MenuSection.vue'
import DescripcionSection from '@/components/DescripcionSection.vue'
import ContactoSection from '@/components/ContactoSection.vue'
import AppFooter from '@/components/AppFooter.vue'
</script>
