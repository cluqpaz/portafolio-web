<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ListaArtic, type tipoArticulo } from './dataArticulos';
import { ArrowLeft } from '@lucide/vue';

const route = useRoute()
const router = useRouter()
const articulo = ref<tipoArticulo| undefined>(
    ListaArtic.find(articulo => articulo.id === Number(route.params.id))
)
</script>

<template>
    <div 
    class="w-full flex flex-col items-center justify-center text-xl lg:text-2xl font-work-sans-regular transition-all"
    v-if="articulo"
    >

        <div class="w-full bg-white bg-center text-black flex flex-col items-center py-15">
            <div class="flex flex-col max-w-[80%] md:max-w-200 lg:max-w-250 text-left gap-5 md:mx-20">
                <div 
                class="flex items-center text-rojo-estampa text-xl mb-2 hover:underline cursor-pointer"
                @click="router.push('/galeria/articulos')">
                    <ArrowLeft /><p>Más artículos</p>
                </div>
            
                <h1 class="font-work-sans-black text-5xl md:text-6xl">{{articulo.titulo}}</h1>
                <p class="text-2xl md:text-3xl font-bebas-neue">| {{articulo.categoria}} | {{articulo.fecha}} |</p>
                <img class="w-full aspect-video object-cover" :src="`/imagenes/${articulo.imagen}`">
                <p class="whitespace-pre-line mt-10">{{ articulo.cuerpo }}</p>
                
                <div 
                class="flex items-center text-rojo-estampa text-xl mt-5 hover:underline cursor-pointer"
                @click="router.push('/galeria/articulos')">
                    <ArrowLeft /><p>Más artículos</p>
                </div>
            </div>
        </div>

    </div>
</template>

<style scoped>

</style>