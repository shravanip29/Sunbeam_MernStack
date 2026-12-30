export default function Course(info) {
    return <div>
        <h5>{info.title}</h5>
        <div>Duration: {info.duration} Hours</div>
        <div>Fees: Rs. {info.fees}/-</div>
    </div>
}