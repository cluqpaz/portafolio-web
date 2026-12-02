<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2,} from '@lucide/vue';
import { ref } from 'vue';


const correoForm = ref<string>("")
const asuntoForm = ref<string>("")
const mensajeForm = ref<string>("")

const enviarMensaje = async () => {
  estLoading.value=true
  

  await new Promise((resolve) => setTimeout(resolve, 2000))
  estLoading.value=false

  console.log('Formulario enviado:', {
    correo: correoForm.value,
    asunto: asuntoForm.value,
    mensaje: asuntoForm.value,
  })

  correoForm.value=""
  asuntoForm.value=""
  mensajeForm.value=""

}

const estLoading = ref<Boolean>(false)

</script>

<template>
  <div class="w-full flex flex-col items-center justify-center text-xl lg:text-2xl font-work-sans-regular transition-all">
    <div class="flex flex-col max-w-[80%] md:max-w-200 lg:max-w-300 md:m-10 text-left gap-5 py-20">
      <h1 class="font-work-sans-black text-5xl">Contacto</h1>
      <p>Puedes ponerte en contacto con nosotras mandádonos un <strong>correo</strong> a <a href="mailto:laestamparoja@protonmail.com" class="text-rojo-estampa hover:underline">laestamparoja@protonmail.com</a>, mandándonos un mensaje en nuestras <strong>redes</strong> o rellenando el siguiente <strong>formulario</strong>.</p>

      <div class="flex gap-2 text-2xl">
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
                <!-- Formulario mensaje -->
      <form 
        class="flex flex-col gap-2"
        @submit.prevent="enviarMensaje">
        <h2 class="mt-3">Correo</h2>
        <Input 
          type="email" required 
          placeholder="ejemplo@correo.com" 
          class="md:w-1/2 lg:w-1/3 transition-all text-xl h-10"
          v-model="correoForm"
        />

        <h2 class="mt-3">Asunto</h2>
        <Input 
          required 
          placeholder="De qué nos vas a hablar" 
          class="md:w-2/3 transition-all text-xl h-10"
          v-model="asuntoForm"
        />

        <h2 class="mt-3">Mensaje</h2>
        <Textarea 
          required 
          placeholder="Cuéntanos" 
          class="text-xl"
          v-model="mensajeForm"
        />

        <Button
        class="mt-3 w-30 hover:bg-rojo-estampa active:bg-red-400"
        type="submit"
        :disabled="estLoading"
        >
          <Loader2 v-if="estLoading" class="mr-2 h-4 w-4 animate-spin"/>
          <span v-if="estLoading">Enviando...</span>
          <span v-else>Enviar</span>
        </Button>
      </form>

    </div>
  </div>
</template>