import SearchBox from "../components/SearchBox";
import { useState, useEffect, useMemo } from "react";
import Card from "../components/Card";
import jsonData from "../data/data.json";

type QnaItem = {
  id: number;
  question: string;
  answer: string;
  category: string;
};

const MainPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [displayedData, setDisplayedData] = useState<QnaItem[]>([]);
  const initialData = useMemo(() => {
    const shuffled = [...jsonData].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 5);
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = jsonData.filter((item) =>
        item.question.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setDisplayedData(filtered);
    } else {
      setDisplayedData(initialData);
    }
  }, [searchTerm, initialData]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <div className="md:col-span-3">
        <SearchBox value={searchTerm} onChange={setSearchTerm} />
      </div>

      {displayedData.map((item) => (
        <Card
          key={item.id}
          question={item.question}
          answer={item.answer}
          category={item.category}
        />
      ))}
    </div>
  );
};

export default MainPage;
