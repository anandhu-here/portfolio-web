import { Link } from 'react-router-dom';

import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { SlimLayout } from '@/components/SlimLayout';

export default function ContactPage() {
  return (
    <SlimLayout>
      <div className="flex">
        <Link to="/" aria-label="Home">
          <Logo className="h-10 w-auto" />
        </Link>
      </div>
      <h1 className="mt-12 text-lg font-semibold text-gray-900">
        Contact Wyecare Solutions
      </h1>
      <p className="mt-3 text-sm text-gray-700">
        We’d love to hear from you. Reach out using the details below:
      </p>

      <div className="mt-8 space-y-6 text-sm text-gray-700">
        <div>
          <h2 className="font-medium text-gray-900">Address</h2>
          <p>
            Kocheriputhuparampil,
            <br />
            Thrckodithanam PO,
            <br />
            Changanacherry, Kottayam, India
          </p>
        </div>

        <div>
          <h2 className="font-medium text-gray-900">Email</h2>
          <p>
            <a
              href="mailto:admin@wyecaresolutions.com"
              className="text-sky-600 hover:underline"
            >
              admin@wyecaresolutions.com
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-medium text-gray-900">Phone</h2>
          <p>07435382817</p>
        </div>
      </div>

      <Button to="/" className="mt-10">
        Go back home
      </Button>
    </SlimLayout>
  );
}
