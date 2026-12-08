
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const SummaryCard = ({
    title,
    value,
    icon,
    iconBg = "bg-blue-50",
    iconColor = "text-blue-600",
}) => {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">
                        {title}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-gray-900">
                        {value}
                    </h3>
                </div>

                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
                >
                    <FontAwesomeIcon
                        icon={icon}
                        className="text-lg"
                    />
                </div>
            </div>
        </div>
    );
};

export default SummaryCard;
