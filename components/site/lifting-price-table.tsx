import { liftingPrices } from "@/lib/menu-items";

const formatWon = (value: number) => `${value.toLocaleString("ko-KR")}원`;

const LIFTING_ROWS: {
  key: keyof typeof liftingPrices;
  name: string;
  sub?: string;
}[] = [
  { key: "volink", name: "볼링크", sub: "볼뉴머+슈링크 각각" },
  { key: "shurink", name: "슈링크" },
  { key: "volnewmer", name: "볼뉴머" },
];

function findShot(key: keyof typeof liftingPrices, shot: "300" | "600") {
  const row = liftingPrices[key].find((item) => item.label.includes(shot));
  if (!row) {
    throw new Error(`리프팅 가격을 찾을 수 없습니다: ${key} ${shot}샷`);
  }
  return row;
}

export default function LiftingPriceTable({ isEvent }: { isEvent: boolean }) {
  return (
    <table
      aria-label="리프팅 가격표"
      className="w-full table-fixed border-y border-[#111] text-right text-[13px] tabular-nums sm:text-sm"
    >
      <thead className="border-b border-[#d4d4d4] text-xs text-[#555]">
        <tr>
          <th className="w-[40%] py-2 pr-1 text-left font-medium">시술</th>
          <th className="w-[30%] whitespace-nowrap px-1 py-2 font-medium">300샷</th>
          <th className="w-[30%] whitespace-nowrap pl-1 py-2 font-medium">600샷</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#e5e5e5]">
        {LIFTING_ROWS.map(({ key, name, sub }) => {
          const shot300 = findShot(key, "300");
          const shot600 = findShot(key, "600");
          return (
            <tr key={key}>
              <th scope="row" className="break-keep py-3 pr-1 text-left font-medium leading-snug text-[#111]">
                <span className="block">{name}</span>
                {sub ? <span className="block text-[11px] font-normal text-[#555] sm:text-xs">({sub})</span> : null}
              </th>
              {[shot300, shot600].map((item, idx) => (
                <td key={item.label} className={`whitespace-nowrap py-3 ${idx === 0 ? "px-1" : "pl-1"}`}>
                  {isEvent ? (
                    <>
                      <del className="block text-[11px] font-normal leading-tight text-[#767676]">
                        {formatWon(item.price)}
                      </del>
                      <strong className="block font-bold leading-tight text-[#111]">
                        {formatWon(item.eventPrice)}
                      </strong>
                    </>
                  ) : (
                    <span className="font-semibold text-[#111]">{formatWon(item.price)}</span>
                  )}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
