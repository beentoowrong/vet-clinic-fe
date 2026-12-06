import { defineStore } from "pinia";
import { ref } from "vue";


export const useSpeciesStore = defineStore('species', () => {
    const species = ref([])
    const loading = ref(false)
    const error = ref(null)

    
})