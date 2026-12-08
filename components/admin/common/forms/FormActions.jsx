
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFloppyDisk, faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const FormActions = ({
    cancelHref,
    submitLabel = "Save Changes",
    loading = false,
}) => {
    return (
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">

            <Link
                href={cancelHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
                <FontAwesomeIcon icon={faArrowLeft} />
                Cancel
            </Link>

            <button
                type="submit"
                disabled={loading}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
            >
                <FontAwesomeIcon icon={faFloppyDisk} />
                {loading ? "Saving..." : submitLabel}
            </button>

        </div>
    );
};

export default FormActions;
