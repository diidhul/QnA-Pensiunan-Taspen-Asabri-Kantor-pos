import { Search, X } from "lucide-react"; // Gunakan library ikon seperti Lucide

interface SearchProps {
  value: string;
  onChange: (val: string) => void;
}

const SearchBox = ({ value, onChange }: SearchProps) => {
  return (
    <div className="relative w-full mx-5 sm:w-64 md:w-80 group ">
      {/* Ikon Lup di Kiri */}
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-slate-400 group-focus-within:text-amber-500" />
      </div>

      {/* Input Field */}
      <input
        type="text"
        className="block w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-xl leading-5 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all shadow-sm"
        placeholder="Cari info gaji pensiun..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      {/* Tombol Clear (X) - Hanya muncul jika ada teks */}
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-red-500 text-slate-400"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};
export default SearchBox;
