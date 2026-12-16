import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Logo({ className = '', onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Emaspedia — Beranda"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center">
        <span
          className="absolute inset-0 rounded-full bg-gold/25 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />
        <img
          src={logo}
          alt=""
          width="44"
          height="44"
          draggable="false"
          className="relative h-11 w-11 object-contain drop-shadow-[0_2px_10px_rgba(212,175,55,0.22)] transition-transform duration-500 group-hover:scale-105"
        />
      </span>

      <span className="flex flex-col">
        <span className="font-sans text-[15px] font-semibold tracking-[0.26em] text-white transition-colors duration-300 group-hover:text-gold-light">
          EMASPEDIA
        </span>
        <span className="mt-1 text-[7.5px] font-medium tracking-[0.32em] text-muted/80 uppercase">
          Logam Mulia
        </span>
      </span>
    </Link>
  )
}
