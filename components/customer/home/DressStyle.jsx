import React from 'react'

const DressStyle = () => {
    return (
        <section className="mx-auto mt-14 max-w-[1240px] px-4 md:mt-20 md:px-6">

            <div className="rounded-[24px] bg-soft px-5 py-10 md:rounded-[40px] md:px-16 md:py-[70px]">

                <h2 className="text-center font-display text-[32px] md:text-5xl">
                    BROWSE BY DRESS STYLE
                </h2>

                <div className="mt-8 grid auto-rows-[190px] gap-4 md:mt-16 md:auto-rows-[289px] md:grid-cols-3 md:gap-5">

                    <a href="#" className="relative overflow-hidden rounded-[20px] bg-white md:col-span-1">
                        <span className="absolute left-6 top-4 z-10 text-2xl font-bold md:left-9 md:top-6 md:text-4xl">
                            Casual
                        </span>
                        <img
                            src="/images/casual.png"
                            alt="Casual style"
                            className="absolute bottom-0 right-0 h-full w-3/4 object-cover object-top"
                        />
                    </a>

                    <a href="#" className="relative overflow-hidden rounded-[20px] bg-white md:col-span-2">
                        <span className="absolute left-6 top-4 z-10 text-2xl font-bold md:left-9 md:top-6 md:text-4xl">
                            Formal
                        </span>
                        <img
                            src="/images/formal.png"
                            alt="Formal style"
                            className="absolute bottom-0 right-0 h-full w-3/4 object-cover object-top"
                        />
                    </a>

                    <a href="#" className="relative overflow-hidden rounded-[20px] bg-white md:col-span-2">
                        <span className="absolute left-6 top-4 z-10 text-2xl font-bold md:left-9 md:top-6 md:text-4xl">
                            Party
                        </span>
                        <img
                            src="/images/party.png"
                            alt="Party style"
                            className="absolute bottom-0 right-0 h-full w-3/4 object-cover object-top"
                        />
                    </a>

                    <a href="#" className="relative overflow-hidden rounded-[20px] bg-white md:col-span-1">
                        <span className="absolute left-6 top-4 z-10 text-2xl font-bold md:left-9 md:top-6 md:text-4xl">
                            Gym
                        </span>
                        <img
                            src="/images/gym.png"
                            alt="Gym style"
                            className="absolute bottom-0 right-0 h-full w-3/4 object-cover object-top"
                        />
                    </a>

                </div>
            </div>
        </section>
    )
}

export default DressStyle
