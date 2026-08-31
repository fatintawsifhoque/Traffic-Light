<template>
  <section class="h-[95vh] w-screen bg-blue-950 flex items-center justify-center">
    <div class="h-60 w-20 rounded-full bg-gray-400 border-4 border-white flex flex-col items-center justify-evenly">
      <div class="h-15 w-15 rounded-full" :class="light =='red'?'bg-red-500 shadow-[0_0_25px_10px_rgba(239,68,68,0.7)]' : 'bg-red-900'"></div>
      <div class="h-15 w-15 rounded-full" :class="light =='yellow'?'bg-yellow-200 shadow-[0_0_25px_10px_rgba(250,204,21,0.7)]' : 'bg-yellow-950'"></div>
      <div class="h-15 w-15 rounded-full" :class="light =='green'?'bg-green-500 shadow-[0_0_25px_10px_rgba(34,197,94,0.7)]' : 'bg-green-950'"></div>
    </div>
  </section>

  <section
    class="h-[5vh] w-screen bg-white flex items-center justify-center gap-1 border-t border-gray-100"
  >
    <p class="text-gray-500 text-sm">
      Developed by
    </p>

    <a
      href="https://github.com/fatintawsifhoque"
      target="_blank"
      rel="noopener noreferrer"
      class="text-sm font-bold text-cyan-600 hover:text-cyan-800 hover:underline transition"
    >
      Fatin Tawsif Hoque
    </a>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const light = ref('red')
const update = () => {
  if (light.value == 'red') {
    light.value = 'yellow'
  }
  else if (light.value == 'yellow') {
    light.value = 'green'
  }
  else {
    light.value = 'red'
  }
}
setInterval(update,5000)
</script>

<style scoped>
</style>