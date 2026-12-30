import Course from './Course.jsx'

export default function Person() {
    const name = "Shravani Patil"
    const age = 20
    const address = "Kolhapur"

    return <div>
        <h4>{name.toUpperCase()}</h4>
        Age: {age + 1}<br/>
        Address: {address}

        <hr/>
        
        <Course title="MERN" duration={80} fees={12000}/>
    </div>
}