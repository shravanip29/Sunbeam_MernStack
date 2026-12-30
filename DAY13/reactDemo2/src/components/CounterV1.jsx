import {toast} from 'react-toastify'

export default function CounterV1() {
    function handleIncrClick() {
        // alert("Increment Button clicked!")
        toast.success("Increment Button clicked!")
    }
    function handleDecrClick() {
        // alert("Decrement Button clicked!")
        toast.error("Decrement Button clicked!")
    }
    function handleResetClick() {
        // alert("Reset Button clicked!")
        toast("Reset Button clicked!")
    }

    return <div>
        <h3>Counter demo</h3>
        <button onClick={handleIncrClick} className="btn btn-primary m-2">Increment</button>
        <button onClick={handleDecrClick} className="btn btn-danger m-2">Decrement</button>
        <button onClick={handleResetClick} className="btn btn-success m-2">Reset</button>
    </div>
}