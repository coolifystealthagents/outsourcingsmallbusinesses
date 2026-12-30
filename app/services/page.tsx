import ServiceOverview from "./ServiceOverview";
import { Header, Footer } from "../components";

export const metadata = { alternates: { canonical: 'https://outsourcingsmallbusinesses.com/services' }, title: 'Small Business Outsourcing Services', description: 'Explore realistic Philippines-based support services with clear deliverables, tools, owner controls, and launch plans.' };

export default function ServicesPage() {
  return <><Header/><main className="fleet-main small-directory" data-typography-page="services"><ServiceOverview/></main><Footer/></>;
}
