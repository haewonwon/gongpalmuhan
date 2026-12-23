import { LinkButton } from '@/components/ui/LinkButton';
import { profile } from '@/data/profile';

export function ProfileLinks() {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {profile.links.map(({ href, external, label, icon }) => (
        <LinkButton key={href} href={href} external={external}>
          {icon === 'mail' ? '이메일' : label}
        </LinkButton>
      ))}
    </div>
  );
}
