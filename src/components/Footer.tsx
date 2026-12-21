import { profile } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="no-print border-t border-border-brand bg-bg-secondary pt-6 pb-20 text-sm text-text-secondary sm:pb-6">
      <div className="site-container">
        <div className="flex flex-col items-center justify-between gap-2 sm:flex-row sm:pr-16">
          <div>
            © {profile.copyrightYear}{' '}
            <strong className="font-semibold text-text-primary">{profile.name}</strong>. All rights
            reserved.
          </div>
          <div className="flex gap-4">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-accent"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
