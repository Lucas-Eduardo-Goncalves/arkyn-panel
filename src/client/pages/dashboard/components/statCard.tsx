import { styled } from "@linaria/react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;

  border: 1px solid var(--border);
  border-radius: 8px;
  background-color: var(--background-foreground);

  .label {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-body);

    svg {
      width: 16px;
      height: 16px;
      color: var(--text-muted);
    }
  }

  .value {
    font-size: 28px;
    font-weight: 600;
    line-height: 36px;
    color: var(--text-heading);
  }

  .footer {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: auto;

    small {
      font-size: 12px;
      color: var(--text-muted);
    }
  }
`;

type StatCardProps = {
  label: string;
  icon: LucideIcon;
  value: string;
  badge?: ReactNode;
  detail?: string;
};

function StatCard({ label, icon: Icon, value, badge, detail }: StatCardProps) {
  return (
    <Container>
      <span className="label">
        <Icon aria-hidden /> {label}
      </span>
      <strong className="value">{value}</strong>
      <div className="footer">
        {badge}
        {detail && <small>{detail}</small>}
      </div>
    </Container>
  );
}

export { StatCard };
