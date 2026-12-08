import { useLocalStorage, StorageSerializers } from "@vueuse/core";
import { defineStore } from "pinia";
import { computed } from "vue";
import type { AuthUser } from '@/types/auth'

export const useUserStore = defineStore('user', () => {
    const token = useLocalStorage<string | null>('token', null)
    const user = useLocalStorage<AuthUser | null>('user', null, {
        serializer: StorageSerializers.object,
    })

    const isLoggedIn = computed(() => Boolean(token.value && user.value))
    const role = computed(() => user.value?.role ?? null)
    const isOwner = computed(() => role.value === 'OWNER')
    const canAssignOwner = computed(
        () => role.value === 'SUPER_ADMIN' || role.value === 'ADMIN'
    )

    function setUser(nextUser: AuthUser, nextToken: string) {
        user.value = nextUser
        token.value = nextToken
    }

    function logout() {
        user.value = null
        token.value  = null
    }

    return { token, user, isLoggedIn, role, isOwner, canAssignOwner, setUser, logout }
})