import { Bell, CheckCheck, Inbox, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import format from '../../../utils/format';
import { Link, router } from '@inertiajs/react'
import { route } from 'ziggy-js';
import Alert from '../../../utils/alertRequest';
import { useContext } from 'react';
import { ContextBell } from '../ContextBell';
const inisial = (nama = '') =>
  nama.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';

const NotificationItem = ({ item, formatWaktu }) => {
  const unread = !item.read_at;
  const { nama_pengaju, judul, pesan, nomor_pengajuan } = item.data ?? {};
  const setShowNotif = useContext(ContextBell);
  return (
    <li>
      <Link
        href={route('user.read.pengajuan', item.id)}
        onSuccess={_ => setShowNotif(false)}
        onError={
          e => Alert.alertError(e.message
            ||
            'Terjadi kesalahan saat membuka notifikasi.')
        }
        className='group flex cursor-pointer gap-3.5 p-4 transition-colors hover:bg-bg'
      >
        <div
          className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${unread ? 'bg-primary/15 text-primary' : 'bg-slate-100 text-slate-400'
            }`}
        >
          {inisial(nama_pengaju)}
          {unread && (
            <span
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-white transition-shadow group-hover:ring-bg"
              aria-label="Belum dibaca"
            />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className={`truncate text-sm ${unread ? 'text-text' : 'text-slate-500'}`}>
              <span className="font-semibold">{nama_pengaju}</span>
              <span className="text-slate-400"> · </span>
              {judul}
            </p>
            <time className="shrink-0 text-[11px] tabular-nums text-slate-400">{formatWaktu(item.created_at)}</time>
          </div>

          {pesan && (
            <p className={`mt-0.5 line-clamp-2 text-[13px] leading-snug ${unread ? 'text-slate-600' : 'text-slate-400'}`}>
              {pesan}
            </p>
          )}

          {nomor_pengajuan && <p className="mt-2 font-mono text-[11px] text-slate-400">{nomor_pengajuan}</p>}
        </div>
      </Link>
    </li>
  );
};

const Grup = ({ title, items, formatWaktu }) =>
  items.length > 0 && (
    <section>
      <h3 className="sticky top-0 z-10 border-b border-slate-100 bg-white/90 px-6 py-2 text-xs font-medium text-slate-400 backdrop-blur">
        {title}
      </h3>
      <ul className="divide-y divide-slate-100">
        {items.map((item) => (
          <NotificationItem key={item.id} item={item} formatWaktu={formatWaktu} />
        ))}
      </ul>
    </section>
  );

const NotificationOverlay = ({ notifications = [], onClose, belum_dibaca }) => {
  const { formatTanggalBahasaIndonesia: formatWaktu } = format;
  const baru = notifications.filter((n) => !n.read_at);
  const lama = notifications.filter((n) => n.read_at);

  return createPortal(
    (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex justify-end"
      >
        {/* Backdrop: gelap tipis + blur ringan */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />

        {/* Panel: laci kanan penuh di semua ukuran layar */}
        <motion.aside
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="notification-title"
          className="relative flex h-full w-[90%] max-w-sm flex-col overflow-hidden rounded-l-2xl border-l border-slate-200 bg-white text-text shadow-2xl md:w-[420px] md:max-w-none"
        >
          {/* Header */}
          <header className="bg-primary text-white">
            {/* Baris 1: identitas panel */}
            <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/15">
                  <Bell className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 id="notification-title" className="text-lg font-semibold leading-none tracking-tight">
                      Notifikasi
                    </h2>
                    {belum_dibaca > 0 && (
                      <span className="rounded-md bg-white px-1.5 py-0.5 text-[11px] font-semibold tabular-nums leading-none text-primary">
                        {belum_dibaca > 99 ? '99+' : belum_dibaca}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-white/70">Pembaruan alur pengajuan surat</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                aria-label="Tutup notifikasi"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Baris 2: ringkasan & aksi (sedikit lebih gelap dari baris 1) */}
            <div className="flex h-11 items-center justify-between gap-3 border-t border-white/10 bg-black/10 px-6 text-xs">
              <p className="text-white/70">
                {belum_dibaca > 0 ? (
                  <>
                    <span className="font-semibold tabular-nums text-white">{belum_dibaca}</span> belum dibaca
                    <span className="text-white/40"> / </span>
                    <span className="tabular-nums">{notifications.length}</span> total
                  </>
                ) : (
                  'Semua sudah dibaca'
                )}
              </p>
              {belum_dibaca > 0 && (
                <button
                  onClickCapture={_ => router.get(route('user.read.pengajuan', 'all'),{},{
                    onError:error => {
                      Alert.alertError(error?.message)
                    }
                  })}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 font-medium text-white transition-colors hover:bg-white/15"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Tandai semua dibaca
                </button>
              )}
            </div>
          </header>

          {/* Daftar pesan */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {notifications.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-2 px-10 text-center">
                <Inbox className="h-6 w-6 text-slate-300" strokeWidth={1.5} />
                <p className="text-sm font-medium text-slate-600">Tidak ada notifikasi</p>
                <p className="text-xs leading-relaxed text-slate-400">
                  Kabar terbaru tentang pengajuan surat akan muncul di sini.
                </p>
              </div>
            ) : (
              <>
                <Grup title="Baru" items={baru} formatWaktu={formatWaktu} />
                <Grup title="Sebelumnya" items={lama} formatWaktu={formatWaktu} />
              </>
            )}
          </div>
        </motion.aside>
      </motion.div>
    ),
    document.body
  );
};

export default NotificationOverlay;
