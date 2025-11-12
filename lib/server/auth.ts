import {cookies} from "next/headers"

export type User  = {
    id? : number|string
    name? : string
    email? : string
    phone : string
    role? : string
}

export async function getUser(): Promise<User | null> {
    const cookieStore = await cookies()
    const cookie = cookieStore.get?.('user') || (cookieStore as any).get?.('user')
    const user = cookie?.value
    return user ? JSON.parse(user) : null
}