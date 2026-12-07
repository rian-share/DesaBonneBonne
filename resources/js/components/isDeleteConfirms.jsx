import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';
import Alert from '../utils/alertRequest';
import LoadingDelete from './loadingDelete';
export default function isDeleteConfirm({
  setIsOpenConfirm,
  title = "Hapus Data Penduduk?",
  description = "Tindakan ini permanen. Data yang telah dihapus tidak dapat dipulihkan kembali ke dalam sistem.",
  itemName,
  itemId = 1,
  url,
  dataComponent
}) {
  const { delete: hapus, processing } = useForm();
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex min-h-dvh items-center justify-center p-4 sm:p-6 overflow-y-auto scrollbar-thin">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity animate-in fade-in duration-200"
        onClick={e => {
          e.stopPropagation();
          setIsOpenConfirm(false)
        }}
      />

      <motion.div
        initial={{ opacity: 0.3 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        exit={{ opacity: 0 }}
        className="relative my-auto w-full max-w-md bg-bg rounded-2xl shadow-2xl shadow-slate-900/10 border border-slate-100 p-6 z-10 animate-in zoom-in-95 duration-200 overflow-hidden">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-rose-50 rounded-full blur-2xl pointer-events-none" />
        {processing && <LoadingDelete />}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-rose-50 text-primary ring-8 ring-rose-50/50 mb-4 transition-transform hover:scale-105">
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>

          <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
            {title}
          </h3>
          <p className="mt-1.5 text-sm text-slate-500 leading-relaxed max-w-xs">
            {description}
          </p>

          {itemName && (
            <div className="w-full mt-4 p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium text-slate-700 truncate text-center">
              <span className="text-slate-400 font-normal">Data: </span>
              <span className="font-semibold text-slate-800">{itemName}</span>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={e => {
              e.stopPropagation()
              setIsOpenConfirm(false)
            }}
            disabled={processing}
            className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-gray-400/80 hover:bg-gray-400/70 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
          >
            Batal
          </button>

          <button
            type="button"
            disabled={processing}
            onClick={e => {
              e.stopPropagation()
              hapus(route(url, itemId), {
                onSuccess: (page) => {
                  const { status, message } = page.props.flash;
                  status ? Alert.alertSuccess(message) : Alert.alertError(message)
                  setIsOpenConfirm(false);
                },
                only: [...dataComponent, 'flash']
              })
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-primary hover:bg-primary/70 active:scale-[0.98] shadow-sm shadow-rose-200 transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Ya, Hapus</span>
          </button>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}