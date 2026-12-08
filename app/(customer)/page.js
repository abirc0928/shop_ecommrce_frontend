import Footer from "@/components/customer/Footer";
import Brands from "@/components/customer/home/Brands";
import DressStyle from "@/components/customer/home/DressStyle";
import HeroSection from "@/components/customer/home/HeroSection";
import NewArivalsSection from "@/components/customer/home/NewArivalsSection";
import NewsLetter from "@/components/customer/home/NewsLetter";
import Reviews from "@/components/customer/home/Reviews";
import TopSelling from "@/components/customer/home/TopSelling";

export default function Home() {
    return (
        <>

            {/* Hero */}
            <HeroSection />

            {/* Brands */}
            <Brands />

            {/* New Arrivals */}
            <NewArivalsSection />

            {/* Top Selling */}
            <TopSelling />

            {/* Browse By Dress Style */}
            <DressStyle />

            {/* Reviews */}
            <Reviews />

            {/* Newsletter */}
            <NewsLetter />
        </>
    );
}
