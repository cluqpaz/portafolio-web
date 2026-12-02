<script setup lang="ts">
import { ref } from 'vue';
import { ListaObras, type tipoObra } from './dataObras';
import { useRouter } from 'vue-router';

const router = useRouter()
const listadeObras = ref<tipoObra[]>(ListaObras)

</script>

<template>
    <div class="flex flex-col items-center">
    
        <h1 class="w-[80%] p-4 text-6xl font-work-sans-black mt-6 text-rojo">Obras</h1>
        <div class="grid grid-cols-1 md:grid-cols-3 p-4 gap-6 md:max-w-200 lg:max-w-360 mx-7 lg:mx-14">
            <div
            class= "p-4 flex flex-col items-start"
            v-for="obra in listadeObras"
            key="obra"
            >
                <img 
                :src="`/public/obras/${obra.imagen}`"
                class="w-full aspect-16/9 object-cover drop-shadow-lg hover:drop-shadow-xl cursor-pointer"
                @click="router.push(`/galeria/obras/${obra.id}`)"
                />
                <div class="max-w-150 flex flex-col text-left gap-1">
                    <h1 
                        class="text-3xl font-work-sans-black mt-3 cursor-pointer hover:text-rojo-estampa transition-colors"
                        @click="router.push(`/galeria/obras/${obra.id}`)"
                        >
                        {{obra.titulo}}
                    </h1>
                    <p class="text-xl font-bebas-neue text-gray-500">
                        <span>| {{ obra.etiqueta }}</span> | {{obra.fecha}} |
                    </p>
                </div>
            </div>
            
            
        </div>
    </div>
</template>

<style>

</style>
