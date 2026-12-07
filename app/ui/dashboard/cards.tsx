// import {
//   BanknotesIcon,
//   ClockIcon,
//   UserGroupIcon,
//   InboxIcon,
// } from '@heroicons/react/24/outline';
import { lusitana } from "@/app/ui/fonts";
import {
  BadgeDollarSign,
  Users,
  Hourglass,
  FileSpreadsheet,
} from "lucide-react";
import { fetchCardData } from "@/app/lib/data";

const iconMap = {
  collected: BadgeDollarSign,
  customers: Users,
  pending: Hourglass,
  invoices: FileSpreadsheet,
};
const iconsColorMap = {
  collected: "text-green-500",
  customers: "text-blue-500",
  pending: "text-yellow-500",
  invoices: "text-purple-500",
};
// const iconMap = {
//   collected: BanknotesIcon,
//   customers: UserGroupIcon,
//   pending: ClockIcon,
//   invoices: InboxIcon,
// };

export default async function CardWrapper() {
  const {
    numberOfCustomers,
    numberOfInvoices,
    totalPaidInvoices,
    totalPendingInvoices,
    numberOfPaidInvoices,
    numberOfPendingInvoices,
  } = await fetchCardData();
  return (
    <>
      {/* NOTE: Uncomment this code in Chapter 9 */}
      <Card
        title="Collected"
        value={`${totalPaidInvoices} (${numberOfPaidInvoices})`}
        type="collected"
      />
      <Card
        title="Pending"
        value={`${totalPendingInvoices} (${numberOfPendingInvoices})`}
        type="pending"
      />
      <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
      <Card
        title="Total Customers"
        value={numberOfCustomers}
        type="customers"
      />
      {/* <Card title="Collected" value={totalPaidInvoices} type="collected" />
      <Card title="Pending" value={totalPendingInvoices} type="pending" />
      <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
      <Card
        title="Total Customers"
        value={numberOfCustomers}
        type="customers"
      /> */}
    </>
  );
}

export function Card({
  title,
  value,
  type,
}: {
  title: string;
  value: number | string;
  type: "invoices" | "customers" | "pending" | "collected";
}) {
  const Icon = iconMap[type];
  const iconColor = iconsColorMap[type];
  return (
    <div className="rounded-xl bg-gray-50 p-2 shadow-sm shadow-gray-600">
      <div className="flex p-4">
        {Icon ? <Icon className={`h-5 w-5 ${iconColor}`} /> : null}
        <h3 className="ml-2 text-sm font-medium">{title}</h3>
      </div>
      <p
        className={`${lusitana.className}
          truncate rounded-xl bg-white px-4 py-8 text-center text-2xl`}
      >
        {value}
      </p>
    </div>
  );
}
