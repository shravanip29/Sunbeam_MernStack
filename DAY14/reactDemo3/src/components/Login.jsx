import { use, useState } from "react";

export default function Login() {
    const[email, setEmail] = useState(' ')
    const[password, setPassword] = useState(' ')

    const handleEmailChange = (e) => {
        setEmail(e.target.value)
    }

    const handlePasswdChange = (e) => {
        setPassword(e.target.value)
    }

    const handleFormSubmit = (e) => {
        e.preventDefault() // typically written in form submit - to avoid default page submit/refresh
        const form = {email, password}
        alert(JSON.stringify(form))
    }

    return <div className="border border-black p-2 d-inline-block">
        <form onSubmit={handleFormSubmit}>
            <h3>Login</h3>
            <div>
                <label>Email: </label>
                <input onChange={handleEmailChange} type="email"></input>
            </div>
            <div>
                <br/>
                <label>Password: </label>
                <input onChange={handlePasswdChange} type="password"></input>
            </div>
            <div>
                <br/>
                <input type="submit" value="Sign In"></input>
            </div>
        </form>
    </div>
}