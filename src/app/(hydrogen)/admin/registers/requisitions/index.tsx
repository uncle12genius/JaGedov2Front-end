'use client';

import AdminRequestsListsComponent from '@/app/shared/admin/requisitions/requisition-list';
import { Tab } from 'rizzui';

export default function AdminRequisitionsComponent({
  totalTransactions,
  customers,
  transactions,
  drafts,
}: {
  drafts: any;
  customers: any;
  totalTransactions: any;
  transactions: any;
}) {
  // Format the data if needed




  console.log(transactions)
  return (
    <div className="@container">
      <Tab>
        <Tab.List>
          <Tab.ListItem>Requests</Tab.ListItem>
          <Tab.ListItem>Drafts</Tab.ListItem>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <AdminRequestsListsComponent
              totalTransactions={totalTransactions}
              customers={customers}
              transactions={transactions}
            />
          </Tab.Panel>
          <Tab.Panel>
            <AdminRequestsListsComponent
              totalTransactions={totalTransactions}
              customers={customers}
              transactions={drafts}
            />
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
    </div>
  );
}
