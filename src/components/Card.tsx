import { ThumbsUp, User, ThumbsDown } from "lucide-react";

type Props = {
  question: string;
  answer: string;
  category: string;
};

const Card = ({ question, answer, category }: Props) => {
  return (
    <div className="relative w-full sm:w-64 md:w-80 group bg-amber-50 rounded-2xl p-2 shadow-2xl space-y-2">
      {/* Question */}
      <div className="bg-blue-200 rounded-xl p-2 min-h-[80px]">
        <p className="text-md sm:text-md font-semibold text-center break-words">
          {question}
        </p>
      </div>

      {/* Answer */}
      <div className="h-auto bg-blue-200 rounded-xl flex items-center justify-center">
        <p className="text-sm sm:text-md font-medium break-words">{answer}</p>
      </div>

      {/* Category */}
      <div className="h-sm mt-1.5 bg-green-200 rounded-md flex items-center justify-between gap-4">
        <div className="bg-white rounded-full p-0.5">
          <User />
        </div>
        <p className="text-sm font-semibold">{category}</p>

        {/* Dua Kolom Kecil di Bawah */}
        <div className="h-sm col-end-1  rounded-md flex items-center gap-2">
          <button className="text-sm font-medium">
            <ThumbsUp />
          </button>

          <button className="text-sm font-medium">
            <ThumbsDown />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
