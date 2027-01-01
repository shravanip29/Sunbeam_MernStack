/*
// hardcoding list items
export default function CountryList() {
    const countries = ["India", "SriLanka", "Singapore", "Nepal", "Bhutan"]
    return <div>
        <ul>
            <li>{countries[0]}</li>
            <li>{countries[1]}</li>
            <li>{countries[2]}</li>
            <li>{countries[3]}</li>
            <li>{countries[4]}</li>
        </ul>
    </div>
}
    

// using loop
export default function CountryList() {
    const countries = ["India", "SriLanka", "Singapore", "Nepal", "Bhutan"]
    const listItems = []
    for(const country of countries) {
        listItems.push(<li>{country}</li>)
    }
    return <div>
        <ul>
            {listItems}
        </ul>
    </div>
}
*/

// using map()
export default function CountryList() {
    const countries = ["India", "SriLanka", "Singapore", "Nepal", "Bhutan"]
    return <div>
        <ul>
            {countries.map(item => <li key={item}>{item}</li>)}
        </ul>
    </div>
}