type QnaItem = {
  id: number;
  question: string;
  answer: string;
  category: string;
};

export function getRandomItems(arr: QnaItem[], count: number): QnaItem[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
