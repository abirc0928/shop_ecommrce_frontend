import CouponTable from "@/components/admin/coupons/CouponTable";

const CouponPage = () => {
    return (
        <div>
            <CouponTable
                initialCoupons={[]}
                initialPagination={{
                    currentPage: 1,
                    totalPages: 1,
                    total: 0,
                    from: 0,
                    to: 0,
                }}
            />
        </div>
    );
};

export default CouponPage;