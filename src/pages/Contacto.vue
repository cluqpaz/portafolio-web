<script setup lang="ts">
import { Button } from '@/components/ui/button';
</script>

<template>
  <div class="flex flex-col items-center">
  
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d694.5386055190713!2d37.645556699747026!3d55.82829239693089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b5367926f3e95f%3A0xe9f688e59408f6bf!2sObrero%20y%20koljosiana!5e1!3m2!1ses!2ses!4v1796163495575!5m2!1ses!2ses" width="600" height="450" style="border:0;" allowfullscreen="true" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
    <div class="flex gap-2 mt-5">
        <a href="https://www.instagram.com/laestamparoja/" target="_blank">
          <Button
            class=" hover:bg-rose-500 active:bg-rose-400 flex items-center"
            >
            <img class="-m-1 h-6.75 invert" src="/icons/instagram-logo.svg"/>
            Instagram
          </Button>
        </a>

        <a href="https://substack.com/@estamparoja" target="_blank">
          <Button
            class=" hover:bg-orange-500 active:bg-orange-300 flex items-center"
            >
            <img class="h-4.5 invert" src="/icons/substack logo.svg"/>
            Substack
          </Button>
        </a>

        <a href="https://laestamparoja.bsky.social" target="_blank">
          <Button
            class=" hover:bg-blue-600 active:bg-blue-300 flex items-center"
            >
            <img class="h-5 invert" src="/icons/bluesky logo.svg"/>
            Bluesky
          </Button>
        </a>

        <a href="https://medium.com/@estamparoja5" target="_blank">
          <Button
            class=" hover:bg-gray-600 active:bg-gray-400 flex items-center"
            >
            <img class="h-5 invert" src="/icons/medium logo.svg"/>
            Medium
          </Button>
        </a>
      
    </div>
  </div>
</template>