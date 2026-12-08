import React from 'react'

const Brands = () => {
  return (
      <section className="bg-black">
                <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-10 gap-y-5 px-4 py-8 text-white md:justify-between md:px-6 md:py-11">

                    <span className="text-2xl md:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
                        VERSACE
                    </span>

                    <span className="text-2xl italic md:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
                        ZARA
                    </span>

                    <span className="text-2xl tracking-wide md:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
                        GUCCI
                    </span>

                    <span className="text-2xl font-bold tracking-wide md:text-4xl" style={{ fontFamily: "Georgia, serif" }}>
                        PRADA
                    </span>

                    <span className="text-xl md:text-3xl">Calvin Klein</span>
                </div>
            </section>
  )
}

export default Brands
