//customHook dung de luu tru du lieu ngay ca khi tai lai trang  ket hop voi useState
// useLocalStorage
// │
// ├─ localStorage có dữ liệu?
// │
// ├─ Có
// │   └─ JSON.parse()
// │
// └─ Không
//     └─ initialValue
import { useEffect, useState } from "react";

export default function useLocalStorage(key, initalValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    if (saved) {
      return JSON.parse(saved);
    }
    //     [
    //   {
    //     id: 1,
    //     text: "Học React",
    //   },
    // ];
    return initalValue;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  // '[{"id":1,"text":"React"}]'
  return [value, setValue];
}
