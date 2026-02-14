import SearchBox from "../components/SearchBox";
import { useEffect, useState } from "react";
import Card from "../components/Card";

type QnaItem = {
  id: number;
  question: string;
  answer: string;
  category: string;
};

const MainPage = () => {
  const [data, setData] = useState<QnaItem[]>([]);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((json: QnaItem[]) => {
        console.log(json); // cek isi data
        const shuffled = [...json].sort(() => 0.5 - Math.random());
        setData(shuffled.slice(0, 5));
      })
      .catch((err) => console.error("Gagal ambil data:", err));
  }, []);

  // useEffect(() => {
  //   let mounted = true;
  //   fetch("/data.json")
  //     .then((res) => res.json())
  //     .then((json: QnaItem[]) => {
  //       if (mounted) {
  //         const shuffled = [...json].sort(() => 0.5 - Math.random());
  //         setData(shuffled.slice(0, 5));
  //       }
  //     });
  //   return () => {
  //     mounted = false;
  //   };
  // }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <SearchBox
        value={""}
        onChange={function (val: string): void {
          throw new Error("Function not implemented.");
        }}
      />
      {data.map((item) => (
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
