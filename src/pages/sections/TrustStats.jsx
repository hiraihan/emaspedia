import { useSiteData } from '../../context/SiteDataContext'
import Reveal from '../../components/ui/Reveal'
import StatCounter from '../../components/ui/StatCounter'

export default function TrustStats() {
  const { branches } = useSiteData()
  const branchNames = branches.map((b) => b.shortName || b.city).join(', ')

  const stats = [
    {
      value: 6,
      suffix: '+',
      label: 'Tahun pengalaman',
      description: 'Melayani pembeli dan penjual emas sejak 2020.',
    },
    {
      value: 100,
      suffix: '%',
      label: 'Emas diuji XRF',
      description: 'Setiap emas melewati uji kadar dengan mesin XRF sebelum transaksi.',
    },
    {
      text: 'Bisa',
      label: 'Jual emas tanpa surat',
      description: 'Emas tanpa surat atau sertifikat tetap kami terima, dengan kadar yang diuji XRF di depan Anda.',
    },
    {
      value: branches.length,
      suffix: '',
      label: 'Cabang resmi',
      description: branchNames ? `${branchNames}.` : 'Seturan, Godean, Magelang, dan Klaten.',
    },
  ]
  return (
    <section className="relative border-b border-white/[0.06]">
      <div className="container-lux py-14 md:py-16">
        <Reveal>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/[0.08] pt-10 lg:grid-cols-4 lg:gap-0 lg:pt-12">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`lg:px-8 ${index !== 0 ? 'lg:border-l lg:border-white/[0.08]' : 'lg:pl-0'} ${
                  index !== stats.length - 1 ? 'lg:pr-8' : 'lg:pr-0'
                }`}
              >
                <p className="nums font-serif text-[2.4rem] leading-none text-white sm:text-[3.1rem] lg:text-[3.6rem]">
                  {stat.text ? (
                    <span className="gold-text">{stat.text}</span>
                  ) : (
                    <StatCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals ?? 0}
                      className="gold-text"
                    />
                  )}
                </p>
                <p className="mt-4 font-mono text-[11.5px] font-medium tracking-[0.12em] text-gold-light uppercase">
                  {stat.label}
                </p>
                <p className="mt-2 max-w-[240px] text-[13.5px] leading-relaxed text-muted">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
