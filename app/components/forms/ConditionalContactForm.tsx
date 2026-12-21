'use client';

// Node modules
import { usePathname } from 'next/navigation';

// Components
import { ContactForm } from './ContactForm';

export const ConditionalContactForm = () => {
  const pathname = usePathname();

  // The floating Contact modal is suppressed on landing pages so it does not
  // collide with the LP sticky Call button, and on the Contact page, which has
  // the same form inline.
  if (pathname.startsWith('/lp/') || pathname.startsWith('/contact')) {
    return null;
  }

  return <ContactForm />;
};
