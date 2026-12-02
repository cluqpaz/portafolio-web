<script setup lang="ts">
import { ref } from 'vue';
import { ListaObras, type tipoObra } from './dataObras';
import { useRoute, useRouter } from 'vue-router';
import { ArrowLeft } from '@lucide/vue';

const route = useRoute()
const router = useRouter()

const obra = ref<tipoObra| undefined>(
    ListaObras.find(obra => obra.id === Number(route.params.id))
)
</script>

<template>
    <div 
        class="p-6 gap-6 flex flex-col items-center"
        v-if="obra"
    >
        <img :src="`/obras/${obra.imagen}`" class="max-h-180 w-auto lg:max-w-3/5 transition-all shadow-xl">
        <div class="flex flex-col items-center w-3/5">
            <h1 class="font-bebas-neue text-6xl">{{obra.titulo}}</h1>
            <p class="text-2xl font-bebas-neue text-gray-500">{{ obra.etiqueta }} | {{obra.fecha}}</p>
            <p class="font-work-sans-regular text-xl whitespace-pre-line mt-5">{{obra.descripcion}}</p>
        </div>

        <div 
        class="flex items-center text-rojo-estampa text-xl mt-5 hover:underline cursor-pointer w-3/5"
        @click="router.push('/galeria/obras')">
            <ArrowLeft /><p>Más obras</p>
        </div>
    </div>
</template>

<style scoped>

</style>