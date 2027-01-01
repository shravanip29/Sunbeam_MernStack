import axios from "axios"
import config from "./config"

export async function authenticate(credentials) {
    const resp = await axios.post(config.BASE_URL + '/users/signin', credentials)
    const result = resp.data
    if(result.status === "error") 
        throw new Error(result.message)
    const userJson = JSON.stringify(result.data)
    sessionStorage.setItem("user", userJson)
    return result.data
}

export function getUser() {
    const userJson = sessionStorage.getItem("user")
    const user = JSON.parse(userJson)
    return user
}