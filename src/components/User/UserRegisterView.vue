
<script setup lang="ts">
import { alertError, alertSuccess } from '@/lib/alert';
import { userRegister } from '@/lib/api/AuthApi';
import { reactive } from 'vue';
import { useRouter } from 'vue-router';


const router = useRouter()
const user = reactive({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: "", 
})

async function handleSubmit() {
    const response = await userRegister(user)
    const responseBody = await response.json()

    console.log(responseBody)

    if (response.status !== 200) {
        await alertError(responseBody.error);
    } else {
        await alertSuccess("User registered successfully!")
        await router.push({
            path: "/auth/login"
        })
    }
}

</script>

<template>
    <div class="register-container">
        <!-- Background Image -->
        <div class="background-image"></div>

        <!-- Register Card -->
        <div class="register-card">
            <div style="color:var(--main-color)">
                <h1 
                class="fw-bold"
                >Welcome To Vet Clinic</h1>
                <p
                class="fw-medium"
                >Lorem Ipsum Dolor Sit Amet</p>
            </div>

            <div>
                <form v-on:submit.prevent="handleSubmit">
                    <div class="mb-6 fw-bold">
                        <label for="name" class="form-label">
                            Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            class="form-control"
                            placeholder="Insert Full Name"
                            required
                            v-model="user.name"
                        >
                    </div>

                    <div class="mb-3">
                        <label for="email" class="form-label">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            class="form-control"
                            placeholder="nyanyun@example.com"
                            required
                            v-model="user.email"
                        >
                    </div>

                    <div class="mb-3">
                        <label for="password" class="form-label">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            class="form-control"
                            placeholder="Enter Password"
                            required
                            v-model="user.password"
                        >
                    </div>

                    <div class="mb-3">
                        <label for="phone" class="form-label">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            class="form-control"
                            placeholder="089123456178"
                            required
                            v-model="user.phoneNumber"
                        >
                    </div>

                    <div class="mb-3">
                        <label for="address" class="form-label">
                            Address
                        </label>
                        <input
                            type="text"
                            id="address"
                            class="form-control"
                            placeholder="Insert Address"
                            required
                            v-model="user.address"
                        >
                    </div>

                    <button 
                    style="background-color: var(--button-color);"
                    type="submit" 
                    class="btn w-100 text-light fw-bold">
                        Register
                    </button>

                    <div class="text-center mt-3">
                        Already have an account?
                        <RouterLink to="/auth/login">
                            Sign in
                        </RouterLink>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
<style scoped>
.register-container {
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
.register-card {
    position: relative;
    z-index: 1;

    width: 90%;
    max-width: 500px;

    padding: 30px;
    box-sizing: border-box;

    background: rgba(255, 255, 255, 0.9);
    border-radius: 15px;

    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.register-card h2 {
    font-size: clamp(1rem, .9rem + .5vw, 1.125rem);
    font-weight: bold;
}
</style>
