// Local (non-upstream) branding. Upstream files only import from here, so an
// upgrade can conflict on a one-line hook at most.
import { FormattedMessage } from 'react-intl';

import { HeartIcon } from '@phosphor-icons/react';

import { initialState } from '@/mastodon/initial_state';

import classes from './footer_links.module.scss';
import { NavigationLink } from './navigation_link';

// Added to the initial state by config/initializers/zzz_local_branding.rb
const donationPageUrl = (
  initialState?.meta as { donation_page_url?: string | null } | undefined
)?.donation_page_url;

// Reuses an upstream message, so every locale already has a translation.
const donate = (
  <FormattedMessage
    id='annual_report.shared_page.donate'
    defaultMessage='Donate'
  />
);

const services = ['fediverse.us', 'neat.computer', 'mstdn.party', 'mstdn.plus'];

export const DonateNavigationLink: React.FC = () =>
  donationPageUrl ? (
    <NavigationLink
      as='a'
      href={donationPageUrl}
      target='_blank'
      rel='noopener'
      icon={HeartIcon}
    >
      {donate}
    </NavigationLink>
  ) : null;

export const LocalFooterLinks: React.FC = () => (
  <>
    {donationPageUrl && (
      <li>
        <a href={donationPageUrl} target='_blank' rel='noopener'>
          {donate}
        </a>
      </li>
    )}
    <li>
      <a href='https://www.jonaharagon.com' target='_blank' rel='noopener'>
        jonaharagon.com
      </a>
    </li>
  </>
);

export const LocalFooterSection: React.FC = () => (
  <section>
    <h2 className={classes.heading}>Our services</h2>
    <ul className={classes.list}>
      {services.map((host) => (
        <li key={host}>
          <a href={`https://${host}`} target='_blank' rel='noopener'>
            {host}
          </a>
        </li>
      ))}
    </ul>
  </section>
);
