<script setup lang="ts">
import { useUserStore } from '@/stores/user.store';
import { Gender } from '@/types/pet';
import { storeToRefs } from 'pinia';
import { onMounted, reactive } from 'vue';

// Cara ambil store ke komponen
const userStore = useUserStore()
const { canAssignOwner, user } = storeToRefs(userStore)

const form = reactive({
    ownerId: null as number | null,
    name: '',
    speciesId: null as number | null,
    breedId: null as number | null,
    gender: Gender,
    age: 0,
    weightKg: 0,
    specialMarks: '',
    isSterilized: false
})

onMounted(async () => {
    if (canAssignOwner.value) {
    }
})

</script>


<template>

</template>


<style>

</style>