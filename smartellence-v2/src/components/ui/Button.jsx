export default function Button({
    children,
    variant = "primary"
}) {

    const styles = {
        primary:
            "bg-[#0078D4] hover:bg-[#006CBE] text-white",

        secondary:
            "border border-slate-600 hover:border-[#0078D4] text-white bg-transparent"
    };

    return (

        <button
            className={`
            px-6
            py-3
            rounded-xl
            font-semibold
            transition-all
            duration-300
            hover:-translate-y-1
            ${styles[variant]}
            `}
        >
            {children}
        </button>

    );

}