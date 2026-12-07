import { Type } from "lucide-react"
const PredikShareUi = ({ predictive_value, setData }) => {
    return (
    <div className='absolute overflow-hidden rounded-b-xl text-white right-0 left-0 z-50'>
        {
            predictive_value?.map((v) => (
                <div key={v} className='p-2 bg-primary cursor-pointer' onClick={() => setData(v)} >
                    <p>{v}</p>
                </div>
            ))
        }
    </div>)
}
export default PredikShareUi;