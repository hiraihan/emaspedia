import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82svh] items-center justify-center overflow-hidden px-5 pt-32 pb-20">
      <div className="grid-lines absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.09] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative max-w-2xl text-center">
        <p className="font-mono text-[11.5px] font-medium tracking-[0.14em] text-accent-ink uppercase">Halaman tidak ditemukan</p>
        <p className="gold-text nums mt-5 font-serif text-[7rem] leading-[0.85] sm:text-[9rem]">404</p>
        <h1 className="mt-7 text-balance font-serif text-[2rem] leading-[1.12] tracking-[-0.035em] text-fg sm:text-[2.6rem]">
          Sepertinya halaman ini telah berpindah.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
          Tautan yang Anda tuju tidak tersedia. Mari kembali dan temukan informasi harga emas atau
          koleksi Emaspedia lainnya.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button to="/" icon={ArrowLeft}>
            Kembali ke Beranda
          </Button>
          <Button to="/harga-emas" variant="outline" iconRight={ArrowRight}>
            Lihat Harga Emas
          </Button>
        </div>

        <p className="mt-10 text-[12px] text-fg-muted">
          Atau kunjungi{' '}
          <Link to="/kontak" className="font-medium text-accent-ink underline underline-offset-4 transition hover:text-accent">
            halaman kontak
          </Link>{' '}
          untuk berbicara dengan tim kami.
        </p>
      </div>
    </section>
  )
}
