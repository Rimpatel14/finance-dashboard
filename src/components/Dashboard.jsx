import SummaryCards from "./SummaryCards";
import Charts from "./Charts";

export default function Dashboard({ data }) {
  return (
    <div className="mb-6">
      <SummaryCards data={data} />
      <Charts data={data} />
    </div>
  );
}