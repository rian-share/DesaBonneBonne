import {
    IdCard,
    Trash2, UserRound,
    HeartHandshake,
    UserPlus,
    GraduationCap,
    ChevronDown,
    Award
} from "lucide-react"
import { useState } from "react"
import SelectedropDown from "../../../components/selectedDropDown";
import { PENDIDIKAN } from "../utils/objekHelperPenyuratan";
const AddPengikutSuratPindah = ({ fieldPengikut = [], setData, data }) => {
    const [pengikut, setPengikut] = useState(0);
    const [dropdownPendidikan, setDropdownPendidikan] = useState(false);
    console.log(data.form_data_json.ikut_pindah)
    return (
        <div className="space-y-1.5">
            <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider">
                    {fieldPengikut.label} <span className="text-stone-400 font-normal normal-case">({pengikut} orang)</span>
                </label>
                <button
                    type="button"
                    onClick={() => setPengikut(pengikut + 1)}
                    className="px-3 py-1.5 text-[11px] font-bold text-primary bg-primary/10 hover:bg-primary/15 rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Tambah Pengikut</span>
                </button>
            </div>

            <div className="p-3 bg-stone-50 border border-stone-200 rounded-2xl space-y-2">
                {pengikut === 0 ? (
                    <p className="text-[11px] text-stone-400 text-center py-3">
                        Belum ada pengikut. Klik "Tambah Pengikut" jika ada anggota keluarga yang ikut.
                    </p>
                ) : (
                    Array.from({ length: pengikut }).map((_, idx) => (
                        <div key={idx} className="p-3 bg-white border border-stone-200/90 rounded-xl space-y-2">
                            <div className="flex items-center justify-between">
                                <button
                                    type="button"
                                    onClick={() => setPengikut((p) => p - 1)}
                                    className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition cursor-pointer"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                {fieldPengikut.fields?.map(
                                    v => {
                                        const Icon = v.name === 'hubungan_keluarga' ? HeartHandshake : v.name === 'pendidikan_terakhir' ? GraduationCap : IdCard;
                                        if (v.name === 'pendidikan_terakhir') {
                                            return (
                                                <div className='space-y-1.5'>
                                                    <div
                                                        className='relative'
                                                        onClick={e => {
                                                            e.stopPropagation();
                                                            setDropdownPendidikan(!dropdownPendidikan)
                                                        }}
                                                    >
                                                        <div className="cursor-pointer">
                                                            <input
                                                                type="text"
                                                                placeholder={`Pilih ${v.label} `}
                                                                readOnly
                                                                value={data.form_data_json?.ikut_pindah?.[`pengikut${idx + 1}`]?.[v.name] || ''}
                                                                className="w-full bg-stone-50 border pl-9 pr-9 py-2.5 border-stone-200 outline-none rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 cursor-pointer select-none"
                                                            />
                                                            <Icon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                                            <ChevronDown className={`w-4 h-4 text-stone-400 ${dropdownPendidikan ? '' : '-rotate-90'} absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-200`} />
                                                        </div>
                                                        <SelectedropDown
                                                            OPTIONS={PENDIDIKAN}
                                                            showDropDown={dropdownPendidikan}
                                                            setValue={val => {
                                                                setData('form_data_json', {
                                                                    ...data.form_data_json,
                                                                    ikut_pindah: {
                                                                        ...data.form_data_json.ikut_pindah,
                                                                        [`pengikut${idx + 1}`]: {
                                                                            ...data.form_data_json.ikut_pindah[`pengikut${idx + 1}`],
                                                                            [v.name]: val
                                                                        }
                                                                    }

                                                                })
                                                                setDropdownPendidikan(false)
                                                            }}
                                                            value={data.form_data_json?.ikut_pindah?.[v.name]}
                                                            Icon={Award}
                                                        />
                                                    </div>
                                                </div>
                                            )
                                        }
                                        return (
                                            <div className="relative">
                                                <input
                                                    type={v.type}
                                                    required={v.required}
                                                    value={data.form_data_json.ikut_pindah?.[`pengikut${idx + 1}`]?.[v.name] || ''}
                                                    placeholder={`Masukkan ${v.label}`}
                                                    onChange={e => setData('form_data_json', {
                                                        ...data.form_data_json,
                                                        ikut_pindah: {
                                                            ...data.form_data_json?.ikut_pindah,
                                                            [`pengikut${idx + 1}`]: {
                                                                ...data.form_data_json.ikut_pindah[`pengikut${idx + 1}`],
                                                                [v.name]: e.target.value
                                                            }
                                                        }
                                                    })}
                                                    className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-semibold text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition"
                                                />
                                                <Icon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            </div>
                                        )
                                    }
                                )

                                }
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
export default AddPengikutSuratPindah