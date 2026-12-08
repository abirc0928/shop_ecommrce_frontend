export default function FormField({
    label,
    name,
    type = "text",
    placeholder,
    ...props
}) {
    return (
        <div>
            <label htmlFor={name} className="mb-2 block text-sm font-medium">
                {label}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                className="w-full rounded-full bg-[#F0EEED] px-5 py-3.5 outline-none focus:ring-2 focus:ring-black"
                {...props}
            />
        </div>
    );
}