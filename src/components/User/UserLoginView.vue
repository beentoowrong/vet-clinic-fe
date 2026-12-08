<script setup lang="ts">
import { alertError } from '@/lib/alert';
import { UserLogin } from '@/lib/api/AuthApiService';
import { useUserStore } from '@/stores/user.store';
import axios from 'axios';
import { reactive } from 'vue';
import { useRouter } from 'vue-router';


const router = useRouter()
const userStore = useUserStore()
const user = reactive({
    email: "",
    password: "",
})

async function handleSubmit() {
  try {
    const response = await UserLogin(user)
    userStore.setUser(response.data.user, response.data.token)
    await router.push('/dashboard')
  } catch (error) {
    const message = axios.isAxiosError(error)
      ? error.response?.data?.message
      : 'Login failed'
    await alertError(message ?? 'Login failed')
  }
}

</script>

<template>
    <div class="login-container">
        <!-- Background Image -->
        <div class="background-image"></div>

        <!-- Register Card -->
        <div class="login-card">
            <div>
                <h1 
                class="text-4xl font-bold text-heading"
                >Welcome To Vet Clinic</h1>
                <p
                class="text-lg font-normal text-body lg:text-xl"
                >Lorem Ipsum Dolor Sit Amet</p>
            </div>

            <div class="mt-6">
                <form class="max-w-sm mx-auto" v-on:submit.prevent="handleSubmit">
                    <div class="mb-5">
                        <label for="email-alternative" class="block mb-2.5 text-sm font-medium text-heading">Your email</label>
                        <input type="email" id="email-alternative" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="nyannyun@example.com" required v-model="user.email" />
                    </div>
                    <div class="mb-5">
                        <label for="password-alternative" class="block mb-2.5 text-sm font-medium text-heading">Your password</label>
                        <input type="password" id="password-alternative" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="Enter Password" required v-model="user.password" />
                    </div>
                    <button type="submit" class="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Login</button>
                </form>
            </div>
        </div>
    </div>
</template>
<style scoped>
.login-container {
    position: fixed;
    inset: 0;

    display: flex;
    justify-content: center;
    align-items: center;

    overflow: hidden;
}

/* Background */
.background-image {
    position: absolute;
    inset: 0;

    background-image: url("https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?q=80&w=2070&auto=format&fit=crop");

    background-size: cover;
    background-position: center;
    filter: blur(6px);
    transform: scale(1.05);
}

/* Form card */
.login-card {
    position: relative;
    z-index: 1;

    width: 30%;

    padding: 30px;
    box-sizing: border-box;

    background: rgba(255, 255, 255, 0.9);
    border-radius: 15px;

    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

</style>
