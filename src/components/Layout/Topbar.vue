<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user.store'

const userStore = useUserStore()
const { user, isLoggedIn } = storeToRefs(userStore)
const router = useRouter()

const menuOpen = ref(false)

const initials = computed(() =>
  (user.value?.name ?? '')
    .split(' ')
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase(),
)

function handleLogout() {
  menuOpen.value = false
  userStore.logout()
  router.push('/auth/login')
}
</script>

<template>
<nav class="fixed top-0 left-0 z-50 w-full h-16 bg-white border-b border-gray-200">
  <div class="px-3 py-3 lg:px-5 lg:pl-3">
    <div class="flex items-center justify-between">
      <div class="flex items-center justify-start rtl:justify-end">
        <button data-drawer-target="top-bar-sidebar" data-drawer-toggle="top-bar-sidebar" aria-controls="top-bar-sidebar" type="button" class="sm:hidden text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm p-2 focus:outline-none">
            <span class="sr-only">Open sidebar</span>
            <svg class="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h10"/>
   </svg>
         </button>
        <a href="" class="flex ms-2 md:me-24">
          <!-- <img src="" class="h-6 me-3" alt="Logo" /> -->
          <span class="self-center text-lg font-semibold whitespace-nowrap dark:text-white">Vet Clinic</span>
        </a>
      </div>
      <div class="flex items-center">
        <div class="relative flex items-center ms-3">
          <template v-if="isLoggedIn">
            <button
              type="button"
              class="flex text-sm rounded-full focus:ring-4 focus:ring-gray-300"
              :aria-expanded="menuOpen"
              @click="menuOpen = !menuOpen"
            >
              <span class="sr-only">Open user menu</span>
              <span class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-800 text-white text-sm font-medium">
                {{ initials }}
              </span>
            </button>

            <div
              v-if="menuOpen"
              class="absolute right-0 top-0 z-50 bg-white border border-gray-200 rounded-base shadow-lg w-56"
            >
              <div class="px-4 py-3 border-b border-gray-200">
                <p class="text-sm font-medium text-gray-900">{{ user?.name }}</p>
                <p class="text-sm text-gray-500 truncate">{{ user?.email }}</p>
              </div>
              <ul class="p-2 text-sm font-medium">
                <li>
                  <RouterLink
                    to="/dashboard"
                    class="block w-full p-2 rounded hover:bg-gray-100"
                    @click="menuOpen = false"
                  >
                    Profile
                  </RouterLink>
                </li>
                <li>
                  <button
                    type="button"
                    class="block w-full text-left p-2 rounded hover:bg-gray-100"
                    @click="handleLogout"
                  >
                    Sign out
                  </button>
                </li>
              </ul>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</nav>
</template>

<style scoped>

</style>
