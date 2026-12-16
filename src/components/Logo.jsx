import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Logo({ className = '', onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Emaspedia — Beranda"
      className={`group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap ${className}`}
    >
      <span className="relative grid h-9 w-9 shrink-0 place-items-center sm:h-10 sm:w-10">
        <span
          className="absolute inset-0 rounded-full bg-gold/25 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />
        <img
          src={logo}
          alt=""
          width="40"
          height="40"
          draggable="false"
          className="relative h-9 w-9 object-contain drop-shadow-[0_2px_10px_rgba(212,175,55,0.22)] transition-transform duration-500 group-hover:scale-105 sm:h-10 sm:w-10"
        />
      </span>

      <span className="flex flex-col whitespace-nowrap">
        <span className="font-sans text-[13.5px] font-semibold tracking-[0.22em] text-white transition-colors duration-300 group-hover:text-gold-light sm:text-[14.5px]">
          EMASPEDIA
        </span>
        <span className="mt-0.5 text-[8.5px] font-medium tracking-[0.26em] text-muted uppercase">
          Logam Mulia
        </span>
      </span>
    </Link>
  )
}
