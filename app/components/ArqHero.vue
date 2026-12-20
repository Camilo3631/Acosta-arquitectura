<template>
  <section class="grid min-h-svh grid-cols-1 bg-slate-300 font-sans text-slate-900 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">

    <div class="self-center px-5 py-10 md:px-14">
      <h1 class="text-[clamp(2.4rem,4vw,4.2rem)] font-extrabold leading-none tracking-tight">
        {{ $t('hero.title') }}
      </h1>

      <div class="mt-6 h-2 w-22 bg-[#e9b824]" />

      <p class="mt-6 max-w-[34ch] text-lg leading-relaxed">
        {{ $t('hero.text') }}
      </p>

      <div class="mt-9 flex flex-wrap items-center gap-7 font-semibold">
        <NuxtLink
          to="/proyects"
          class="bg-[#a8383b] px-7 py-4 text-white transition-colors hover:bg-slate-900"
        >
          {{ $t('hero.projects') }}
        </NuxtLink>

        <NuxtLink
          to="/contacto"
          class="border-b-2 border-current"
        >
          {{ $t('hero.contact') }}
        </NuxtLink>
      </div>
    </div>

    <figure class="relative aspect-[1234/848] lg:aspect-auto lg:min-h-svh">
      <img
        :src="imagen"
        alt="Cabaña de acero y chapa amarilla con porche rojo en el campo"
        class="absolute inset-0 h-full w-full object-cover object-[55%_50%]"
      >
    </figure>

  </section>
</template>

<script setup>
defineProps({
 titulo: { type: String, default: 'Devolvemos vida a los espacios' },
 texto: { type: String, default: 'Restauramos con respeto por lo que ya existe.'},
 imagen: { type: String, default: "/casa.jpg" }, 
})
</script>