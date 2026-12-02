<script setup lang="ts">
import { RouterView } from 'vue-router';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
   <div class="w-full h-20 bg-stone-900 p-4 flex items-center justify-between">
        <div class="flex items-center">
          <img
          class="h-18 mr-2 transition-all"
          src="/logos/logo estampa roja rojo.png"
          /> 
          <h1 class="hidden md:block text-2xl md:text-4xl text-rojo-estampa font-anton leading-6">
            LA ESTAMPA ROJA
          </h1>
        </div>
        <div class="flex gap-4 text-rojo-estampa font-work-sans-regular">
            <RouterLink to="/" class="p-1 hover:font-bold" active-class="bg-rojo-estampa text-black font-bold">
              Inicio
            </RouterLink>

            <DropdownMenu >
              <DropdownMenuTrigger :class="['p-1', route.path.startsWith('/galeria') ? 'bg-rojo-estampa text-black font-bold' : 'hover:font-bold']">
              Galería
              </DropdownMenuTrigger>

              <DropdownMenuContent class="bg-stone-900 text-rojo-estampa rounded-none">
                <RouterLink to="/galeria/obras">
                  <DropdownMenuItem :class="['rounded-none', route.path==='/galeria/obras' ? 'bg-rojo-estampa text-black font-bold focus:bg-rojo-estampa' : 'focus:font-bold focus:bg-stone-900 focus:text-rojo-estampa']">
                    Obras
                  </DropdownMenuItem>
                </RouterLink>

                <RouterLink to="/galeria/articulos">
                  <DropdownMenuItem :class="['rounded-none', route.path==='/galeria/articulos' ? 'bg-rojo-estampa text-black font-bold focus:bg-rojo-estampa' : 'focus:font-bold focus:bg-stone-900 focus:text-rojo-estampa']">
                    Artículos
                  </DropdownMenuItem>
                </RouterLink>
              </DropdownMenuContent>
            </DropdownMenu>

            <RouterLink to="/manifiesto" class="p-1 hover:font-bold" active-class="bg-rojo-estampa text-black font-bold">Manifiesto</RouterLink>

            <RouterLink to="/Contacto" class="p-1 hover:font-bold" active-class="bg-rojo-estampa text-black font-bold">Contacto</RouterLink> 
        </div>
   </div> 
   
   <main>
    <RouterView />
   </main>
</template>