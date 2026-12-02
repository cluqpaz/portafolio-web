<script setup lang="ts">
import { Button } from '@/components/ui/button';


</script>

<template>
  <div class="w-full flex flex-col items-center justify-center text-xl lg:text-2xl font-work-sans-regular transition-all">
    <div class="flex flex-col max-w-[80%] md:max-w-200 lg:max-w-300 text-left gap-5 py-20">
      <h1 class="font-work-sans-black text-5xl">Contacto</h1>
      <p>Puedes ponerte en contacto con nosotras mandádonos un <strong>correo</strong> a <a href="mailto:laestamparoja@protonmail.com" class="text-rojo-estampa hover:underline">laestamparoja@protonmail.com</a>, mandándonos un mensaje en nuestras <strong>redes</strong> o rellenando el siguiente <strong>formulario</strong>.</p>

      <div class="flex gap-2 text-2xl -mt-15">
        <a href="https://www.instagram.com/laestamparoja/" target="_blank">
          <Button class="cursor-pointer bg-stone-700 hover:bg-rose-500 active:bg-rose-400 flex items-center">
            <img class="-m-1 h-6.75 invert" src="/icons/instagram-logo.svg"/>
            Instagram
          </Button>
        </a>

        <a href="https://substack.com/@estamparoja" target="_blank">
          <Button class="cursor-pointer bg-stone-700 hover:bg-orange-500 active:bg-orange-300 flex items-center">
            <img class="h-4.5 invert" src="/icons/substack logo.svg"/>
            Substack
          </Button>
        </a>

        <a href="https://laestamparoja.bsky.social" target="_blank">
          <Button class="cursor-pointer bg-stone-700 hover:bg-blue-600 active:bg-blue-300 flex items-center">
            <img class="h-5 invert" src="/icons/bluesky logo.svg"/>
            Bluesky
          </Button>
        </a>

        <a href="https://medium.com/@estamparoja5" target="_blank">
          <Button class="cursor-pointer bg-stone-700 hover:bg-gray-600 active:bg-gray-400 flex items-center">
            <img class="h-5 invert" src="/icons/medium logo.svg"/>
            Medium
          </Button>
        </a>
      </div>

      <div>
        <h2>Correo</h2>
        <h2>___</h2>
        <h2>Asunto</h2>
        <h2>____</h2>
        <h2>Mensaje</h2>
        <h2>___</h2>
        <Button>Enviar</Button>
      </div>
    </div>
  </div>
</template>