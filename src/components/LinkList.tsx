import type { LinkItem } from '../types';
import {
  MailLinkIcon,
  ExternalLinkIcon,
  LinkedInIcon,
  SubstackIcon,
  ArrowUpRightIcon,
} from './icons';

interface LinkListProps {
  links: LinkItem[];
}

function iconFor(id: string, type: 'mailto' | 'external') {
  if (id === 'ux_portfolio') return MailLinkIcon;
  if (id === 'linkedin') return LinkedInIcon;
  if (id === 'substack') return SubstackIcon;
  if (type === 'external') return ExternalLinkIcon;
  return MailLinkIcon;
}

export function LinkList({ links }: LinkListProps) {
  const visible = links
    .filter((l) => l.publish && l.state !== 'hidden' && l.state !== 'disabled')
    .sort((a, b) => a.order - b.order);

  return (
    <nav aria-label="Contact and links" className="flex flex-col">
      <ul className="flex flex-col divide-y divide-paper-300 border-y border-paper-300">
        {visible.map((item) => {
          const Icon = iconFor(item.id, item.type);
          const external = item.openInNewTab && item.type === 'external';
          const iconSize = item.id === 'ux_portfolio' ? 'h-6 w-6' : 'h-5 w-5';

          return (
            <li key={item.id} className="py-3.5">
              <a
                href={item.url}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="group flex items-center justify-between rounded-sm transition-colors duration-150 hover:text-sage-dark focus-visible:text-sage-dark"
              >
                <span className="flex flex-col">
                  <span className="flex items-center gap-3 font-sans text-[1rem] font-medium text-ink transition-colors duration-150 group-hover:text-sage group-focus-visible:text-sage">
                    <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center">
                      <Icon className={`${iconSize} text-ink-muted transition-colors duration-150 group-hover:text-sage-dark group-focus-visible:text-sage-dark`} />
                    </span>
                    {item.label}
                    {external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </span>
                  {item.secondary_label && (
                    <span className="ml-[42px] mt-0.5 text-[0.8125rem] leading-tight text-ink-faint transition-colors duration-150 group-hover:text-sage-dark group-focus-visible:text-sage-dark">
                      {item.secondary_label}
                    </span>
                  )}
                </span>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-ink-faint transition-colors duration-150 group-hover:text-sage-dark group-focus-visible:text-sage-dark" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
