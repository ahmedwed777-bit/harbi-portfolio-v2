import { requireAdminPage } from "@/lib/server/admin-page";
import LiveAdmin from "@/components/LiveAdmin";
export default async function Page(){await requireAdminPage();return <LiveAdmin initial="service_requests"/>;}
