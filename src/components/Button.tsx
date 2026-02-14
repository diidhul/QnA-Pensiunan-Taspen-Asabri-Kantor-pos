import type { ReactNode, ButtonHTMLAttributes } from "react";

// 1. Extend interface agar Button ini punya semua attribute button HTML asli (onClick, disabled, type, dll)
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary"; // Contoh penambahan varian
}

const handleNextQuestion = () => {
  alert("Berpindah ke pertanyaan selanjutnya...");
  // Logika pindah data JSON kamu di sini
};

const Button = ({ className, variant = "primary", ...props }: ButtonProps) => {
  // 2. Gabungkan style dasar dengan className tambahan dari luar
  const baseStyles =
    "flex items-center justify-center px-4 py-2 transition-all duration-200 active:scale-95 text-sm font-medium";

  const variants = {
    primary: "bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-md",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-md",
  };

  return (
    <button
      onClick={handleNextQuestion}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props} // 3. Spread props agar onClick, type, dll otomatis terpasang
    >
      {/* {children} */}
    </button>
  );
};

export default Button;
