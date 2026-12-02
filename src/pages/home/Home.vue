<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { useRouter } from 'vue-router';

const router= useRouter()
</script>

<template> 
  <div class="w-full flex flex-col items-center justify-center text-white text-xl lg:text-2xl font-work-sans-regular transition-all">

    <div class="w-full md:min-h-[500px] bg-rojo-estampa text-black flex justify-center py-20">
        <div class="max-w-[80%] md:max-w-200 lg:max-w-300">
          <p class="text-4xl font-work-sans-bold">Somos________________</p>
          <h1 class="font-anton tracking-tight text-[120px] leading-28 my-5">LA ESTAMPA ROJA</h1>
          <p>Una iniciativa colectiva que parte del entendimiento de que no existe, en realidad, el arte por el arte, ni arte que se desarrolle al margen de la política o sea independiente de ella.</p>
          <p>Que bajo el sistema opresor en el que vivimos la cultura sirve de herramienta ideológica, para reprimirnos y justificar el Estado burgués.</p>
        </div> 
    </div>
    
    <div class="w-full bg-white bg-center text-black flex justify-center py-20">
        <div class="max-w-[80%] md:max-w-200 lg:max-w-300 text-left">
          <p>Sabemos que a la burguesía no le interesa que la clase trabajadora tengamos una voz propia, por ello no podemos quedarnos atrás. Debemos hacer uso de todo nuestro alrededor para acabar con toda opresión, para organizarnos y golpear más fuerte. El arte no queda atrás en esta tarea.</p>
          <div class="mt-8 place-self-end p-5 w-[80%] border-3 border-black bg-white text-black text-right">
            <p class="font-work-sans-bold mb-3"> "El arte y la literatura proletarios son parte de la causa de la revolución proletaria en su conjunto; son, como decía Lenin, ‘ruedecilla y tornillo’ del mecanismo general de la revolución."</p>
            <p><span class="italic">Intervenciones en el foro de Yenán sobre arte y literatura</span>, Mao Tse-Tung, 1942</p>
          </div>
        </div> 
    </div>

    <div class="w-full bg-black flex justify-center py-20">
        <div class="max-w-[80%] md:max-w-200 lg:max-w-300 flex flex-col md:flex-row items-center">
          <img class="max-h-[400px] max-w-[400px] brightness-60 contrast-120 saturate-120 mt-15 md:mt-0 md:mr-8 order-last md:order-first" src="/imagenes/bandera_borrosa.jpg">
          <div class="md:max-w-[70%] text-right">
            <h2 class="font-anton text-5xl mb-2">¿Quiénes somos?</h2>
            <p>Esta es una iniciativa impulsada por activistas y colaboradoras del Partido Revolucionario de las y los Trabajadores (PRT) frente a la inquietud y necesidad de recuperar el arte como herramienta de propaganda revolucionaria al servicio de la clase trabajadora.</p>
            <p class="text-left mt-8">Nuestro objetivo es recuperar el arte como una expresión viva de la lucha de nuestra clase, como una herramienta política de la clase trabajadora.</p>
         </div>
        </div> 
    </div>

    <div class="w-full  bg-rojo-estampa bg-[url(/imagenes/vaga_general_rojo.jpg)] bg-bottom bg-blend-hard-light bg-fill flex justify-center py-20">
        <div class="max-w-[80%] md:max-w-200 lg:max-w-300 text-left">
          <p class="font-anton text-6xl italic mb-3">Un arte que</p>
          <div class="pl-7">
            <li><span class="underline">Responda a los intereses del pueblo:</span> que ilustre sus luchas, denuncie sus opresiones, señale a sus enemigos y difunda la necesidad de la Revolución.</li>
            <li><span class="underline">Luche</span> contra la apropiación burguesa del arte.</li>
            <li>Tenga una posición clara en las <span class="underline">tareas revolucionarias.</span></li>
          </div>
        </div> 
    </div>

    <div class="w-full bg-black flex flex-col justify-center items-center gap-3 py-20 font-work-sans-bold">
          <img class="w-[300px] md:w-[350px] self-center m-5" src="/logos/logo estampa roja color.png"/> 
          <h2 class="text-center text-2xl">
            Lee nuestro <RouterLink to="/manifiesto" class="underline hover:text-rojo-estampa">manifiesto</RouterLink>.
          </h2>
          <h2 class="text-center text-2xl">
            Echa un vistazo a nuestras <RouterLink to="/galeria/obras" class="underline hover:text-rojo-estampa">obras</RouterLink> y <RouterLink to="/galeria/articulos" class="underline hover:text-rojo-estampa">artículos</RouterLink>.
          </h2>
          <h2 class="text-center text-2xl">
            ¡Síguenos en redes!
          </h2>
            <div class="flex gap-2">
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
          <iframe
            class="rounded-xl border-2 border-white mt-3"
            src="https://www.instagram.com/laestamparoja/embed"
            width="400"
            height="400"
            frameborder="0"
            scrolling="no"
            loading="lazy"
            title="Perfil de Instagram"
          />
    </div>
      
    </div>

</template>


<style scoped>


</style>