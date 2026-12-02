<script setup lang="ts">
import { ref } from 'vue';
import { ListaObras, type tipoObra } from './dataObras';
import { useRouter } from 'vue-router';

const router = useRouter()
const listadeObras = ref<tipoObra[]>(ListaObras)

</script>

<template>
    <div class="flex flex-col items-center">
    <div class="grid grid-cols-1 md:grid-cols-3 p-4 gap-6 md:max-w-200 lg:max-w-360 mx-7 lg:mx-14 lg:my-7">
        <div
        class= "p-4 flex flex-col items-center gap-4 border-2 border-black cursor-pointer"
        v-for="obra in listadeObras"
        key="obra"
        @click="router.push(`/galeria/obras/${obra.id}`)"
        >
            <img 
            :src="`/public/obras/${obra.imagen}`"
            class="w-full aspect-16/9 object-cover"
            />
            <div class="max-w-150 flex flex-col text-center gap-1">
                <h1 class="text-3xl font-bebas-neue">{{obra.titulo}}</h1>
                <p class="text-xl font-worñ-sans-thin text-gray-500">
                    <span>{{ obra.etiqueta }}</span> | {{obra.fecha}}
                </p>
            </div>
        </div>
        
           
    </div>
    </div>
</template>

<style>

</style>
