import React from 'react'

const NewsLetter = () => {
    return (
        <div className="relative mt-14 md:mt-20">

            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-soft" />

            <section className="relative mx-auto max-w-[1240px] px-4 md:px-6">

                <div className="grid items-center gap-6 rounded-[20px] bg-black px-6 py-8 text-white md:grid-cols-2 md:rounded-[24px] md:px-16 md:py-9">

                    <h2 className="font-display text-[32px] leading-[1.1] md:text-[40px]">
                        STAY UPTO DATE ABOUT OUR LATEST OFFERS
                    </h2>

                    <form
                        className="flex w-full flex-col gap-3 md:ml-auto md:max-w-[349px]"
                    //   onSubmit={(event) => event.preventDefault()}
                    >
                        <label className="flex items-center gap-3 rounded-full bg-white px-4 py-3 text-black">

                            <svg width="20" height="20" fill="none" stroke="#00000066" strokeWidth="1.6">
                                <rect x="2" y="4" width="16" height="12" rx="2" />
                                <path d="M2 6l8 6 8-6" />
                            </svg>

                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="w-full outline-none placeholder:text-black/40"
                            />
                        </label>

                        <button className="rounded-full bg-white py-3 font-medium text-black transition hover:bg-white/90">
                            Subscribe to Newsletter
                        </button>
                    </form>

                </div>
            </section>
        </div>
    )
}

export default NewsLetter
