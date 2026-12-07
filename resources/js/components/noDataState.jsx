import {UserX} from 'lucide-react';
const NoDataState = ({title, body, Icon}) => {
    return (<tr>
        <td colSpan={7} className="py-12 px-4 text-center">
            <div className="flex flex-col items-center justify-center gap-2">
                <div className="p-3 bg-slate-100 rounded-full text-slate-400">
                    <Icon className="w-6 h-6" />
                </div>
                <p className="font-semibold text-slate-700 text-base">{title}</p>
                <p className="text-xs text-slate-400 max-w-sm">
                    {body}
                </p>
            </div>
        </td>
    </tr>)
}
export default NoDataState;