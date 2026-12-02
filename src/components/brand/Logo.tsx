import { markTriangles, MARK_HEIGHT, MARK_WIDTH } from "@/lib/triangles";
import { AVID_PATH, PARTNER_PATH } from "./logo-paths";

type Props = {
  variant?: "full" | "mark";
  /** "light" is for light backgrounds, "dark" for slate. */
  tone?: "light" | "dark";
  className?: string;
  /** Pass an empty string when the logo sits next to a text label. */
  title?: string;
};

export function Logo({ variant = "full", tone = "light", className, title = "Avid Partners" }: Props) {
  const height = variant === "full" ? 920 : MARK_HEIGHT;
  const ink = tone === "light" ? "#1e293b" : "#ffffff";
  return (
    <svg
      viewBox={`0 0 ${MARK_WIDTH} ${height}`}
      className={className}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      focusable="false"
    >
      <g fill="#ffab01">
        {markTriangles.map((points) => (
          <polygon key={points} points={points} />
        ))}
      </g>
      {variant === "full" && (
        <g fill={ink}>
          <path d={AVID_PATH} />
          <path d={PARTNER_PATH} />
        </g>
      )}
    </svg>
  );
}
