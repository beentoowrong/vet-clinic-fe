<script setup lang="ts">
// import { petCreate } from '@/lib/api/PetApi';
// import { Gender, type PetCreateRequest } from '@/types/pet';
// import { useLocalStorage } from '@vueuse/core';
// import { onMounted, reactive } from 'vue';


// const token = useLocalStorage("token", "")
// const authStore = 
// const pet = reactive<PetCreateRequest>({
//   ownerId: 0,
//   name: '',
//   speciesId: 0,
//   breedId: 0,
//   gender: Gender.MALE,
//   age: 0,
//   weightkg: 0,
//   specialMarks: '',
//   isSterilized: false
// })

// async function handleSubmit() {
//     const response = await petCreate(token.value, pet)
// }

// onMounted(() => {
//   if (authStore.user?.role === 'OWNER') {
//     pet.ownerId = authStore.user.id
//   }
// })
</script>


<template>
  <div class="container mx-auto max-w-3xl px-4 py-8">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-800">
        Register New Pet
      </h1>
      <p class="mt-2 text-sm text-gray-500">
        Fill in the information below to register a new pet.
      </p>
    </div>

    <form @submit.prevent="handleSubmit">
      <div class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">

        <!-- Owner -->
        <div v-if="authStore.user?.role !== 'OWNER'">
          <label class="mb-2 block text-sm font-medium text-gray-700">
            Pet Owner
          </label>

          <select
            v-model.number="pet.ownerId"
            class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
            required
          >
            <option value="" disabled>Select Owner</option>
            <option
              v-for="owner in ownerList"
              :key="owner.id"
              :value="owner.id"
            >
              {{ owner.name }}
            </option>
          </select>
        </div>

        <!-- Pet Name -->
        <div>
          <label class="mb-2 block text-sm font-medium text-gray-700">
            Pet Name
          </label>
          <input
            v-model="pet.name"
            type="text"
            placeholder="Enter pet name"
            class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        <!-- Species -->
        <div>
          <label class="mb-2 block text-sm font-medium text-gray-700">
            Species
          </label>
          <select
            v-model.number="pet.speciesId"
            class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
            required
          >
            <option value="" disabled>Select Species</option>
            <option
              v-for="species in speciesList"
              :key="species.id"
              :value="species.id"
            >
              {{ species.name }}
            </option>
          </select>
        </div>

        <!-- Breed -->
        <div>
          <label class="mb-2 block text-sm font-medium text-gray-700">
            Breed
          </label>
          <select
            v-model.number="pet.breedId"
            class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
            required
          >
            <option value="" disabled>Select Breed</option>
            <option
              v-for="breed in breedList"
              :key="breed.id"
              :value="breed.id"
            >
              {{ breed.name }}
            </option>
          </select>
        </div>

        <!-- Gender -->
        <div>
          <label class="mb-2 block text-sm font-medium text-gray-700">
            Gender
          </label>
          <div class="flex gap-6">
            <label class="flex items-center gap-2">
              <input
                v-model="pet.gender"
                type="radio"
                value="MALE"
                required
              />
              <span class="text-sm text-gray-700">Male</span>
            </label>

            <label class="flex items-center gap-2">
              <input
                v-model="pet.gender"
                type="radio"
                value="FEMALE"
              />
              <span class="text-sm text-gray-700">Female</span>
            </label>
          </div>
        </div>

        <!-- Age & Weight -->
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              Age (Years)
            </label>
            <input
              v-model.number="pet.age"
              type="number"
              min="0"
              placeholder="Enter age"
              class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              Weight (KG)
            </label>
            <input
              v-model.number="pet.weightkg"
              type="number"
              min="0"
              step="0.1"
              placeholder="Enter weight"
              class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <!-- Special Marks -->
        <div>
          <label class="mb-2 block text-sm font-medium text-gray-700">
            Special Marks
          </label>
          <textarea
            v-model="pet.specialMarks"
            rows="3"
            placeholder="Describe special characteristics (optional)"
            class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
          ></textarea>
        </div>

        <!-- Sterilized -->
        <div class="flex items-center gap-3">
          <input
            v-model="pet.isSterilized"
            type="checkbox"
            id="isSterilized"
            class="h-4 w-4 rounded border-gray-300"
          />
          <label for="isSterilized" class="text-sm text-gray-700">
            This pet has been sterilized
          </label>
        </div>

        <!-- Actions -->
        <div class="flex justify-end gap-3 border-t border-gray-100 pt-6">
          <button
            type="button"
            @click="$router.back()"
            class="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            class="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Register Pet
          </button>
        </div>

      </div>
    </form>
  </div>
</template>


<style>

</style>