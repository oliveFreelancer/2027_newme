// 학회소개 > 임원명단  (/sample2/about/officers)
const officers = [
  { role: "회장", name: "[이름]", org: "[소속]" },
  { role: "부회장", name: "[이름]", org: "[소속]" },
  { role: "부회장", name: "[이름]", org: "[소속]" },
  { role: "총무이사", name: "[이름]", org: "[소속]" },
  { role: "학술이사", name: "[이름]", org: "[소속]" },
  { role: "편집이사", name: "[이름]", org: "[소속]" },
];

export default function AboutOfficersPage() {
  return (
    <table className="border-t-2 border-neutral-900">
      <caption className="sr-only">임원명단: 직위, 이름, 소속</caption>
      <thead>
        <tr className="border-b border-neutral-300 bg-neutral-50">
          <th scope="col" className="w-1/4 py-4 font-bold">직위</th>
          <th scope="col" className="w-1/4 py-4 font-bold">이름</th>
          <th scope="col" className="py-4 font-bold">소속</th>
        </tr>
      </thead>
      <tbody>
        {officers.map((officer, i) => (
          <tr key={i} className="border-b border-neutral-200 text-center">
            <th scope="row" className="py-4 font-bold">{officer.role}</th>
            <td className="py-4">{officer.name}</td>
            <td className="py-4 text-neutral-600">{officer.org}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
