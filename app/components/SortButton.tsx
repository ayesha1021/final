import type { SortButtonProps } from "../types/package";

export default function SortButton({onSort} :SortButtonProps){
    return(
        <div className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition duration-300 hover:border-blue-500 hover:bg-blue-50">
            <button onClick={onSort}>
                Sort by Price: Low to High
                </button>
        </div>
    );
};