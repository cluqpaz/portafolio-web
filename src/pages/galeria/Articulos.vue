<script setup lang="ts">
import { ref } from 'vue';
import { ListaArtic, type tipoArticulo } from './dataArticulos';
import { useRouter } from 'vue-router';


const listadeArtic = ref<tipoArticulo[]>(ListaArtic)
const router = useRouter()
</script>

<template>
     <div class="flex flex-col items-center p-4 gap-2">
        
        <h1 class="w-[80%] p-4 text-6xl font-work-sans-black my-5 text-rojo">Artículos</h1>

        <div 
        class="w-[80%] h-80 p-4 flex"
        v-for="articulo in listadeArtic"
        key="articulo"
        >
            <img 
            :src="`/public/imagenes/${articulo.imagen}`"
            class="h-70 w-105 cursor-pointer"
            @click="router.push(`/galeria/articulos/${articulo.id}`)"
            />
            <div class="ml-9 flex flex-col justify-center">
                <h1 class="text-4xl font-work-sans-black cursor-pointer hover:text-rojo-estampa transition-colors"  @click="router.push(`/galeria/articulos/${articulo.id}`)">{{ articulo.titulo }}</h1>
                <p class="text-xl font-bebas-neue">| {{articulo.categoria}} | {{articulo.fecha}} |</p>
            </div>
        </div>
           
    </div>
</template>