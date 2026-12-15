// Top navigation shared by every screen. Built on the design system's TopBar:
// product name on the left, the four workspace links next to it, and the
// signed-in analyst on the right.
import { TopBar } from '@nokgridcore/ui/top-bar';
import { Avatar } from '@nokgridcore/ui/avatar';

export type NavKey = 'cases' | 'patterns' | 'chekr' | 'reports';

const LINKS: { key: NavKey; label: string; href: string }[] = [
  { key: 'cases', label: 'Case review', href: '#/cases' },
  { key: 'patterns', label: 'Fraud patterns', href: '#/patterns' },
  { key: 'chekr', label: 'Chekr', href: '#/chekr' },
  { key: 'reports', label: 'Reports', href: '#/reports' },
];

export default function TopNav({ active }: { active?: NavKey }) {
  return (
    <TopBar
      className="fc-topnav"
      showSidebarToggle={false}
      showLogo={false}
      productName="FraudChek"
      showSearch={false}
      leading={
        <nav aria-label="Workspace" className="fc-topnav-links">
          {LINKS.map((l) => (
            <a key={l.key} href={l.href} aria-current={l.key === active ? 'page' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
      }
      actions={
        <div className="fc-topnav-user">
          <span className="fc-topnav-name">
            <span>Tomas Nunez</span>
            <span>Operations analyst</span>
          </span>
          <Avatar type="initials" initials="TN" size="sm" />
        </div>
      }
    />
  );
}
