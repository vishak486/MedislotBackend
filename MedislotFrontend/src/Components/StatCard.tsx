type Tone = "teal" | "blue" | "violet" | "amber" | "green" | "rose";

interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  tone?: Tone;
}

const toneClass: Record<Tone, string> = {
  teal: "",
  blue: "tone-blue",
  violet: "tone-violet",
  amber: "tone-amber",
  green: "tone-green",
  rose: "tone-rose",
};

const StatCard = ({ icon, label, value, tone = "teal" }: StatCardProps) => (
  <div className="card-soft p-3 p-md-4 d-flex align-items-center gap-3 h-100">
    <span className={`icon-box icon-box-lg ${toneClass[tone]}`}><i className={`bi ${icon}`} /></span>
    <div>
      <div className="fs-3 fw-800" style={{ color: "var(--ms-navy)" }}>{value}</div>
      <div className="text-muted-ms small">{label}</div>
    </div>
  </div>
);

export default StatCard;