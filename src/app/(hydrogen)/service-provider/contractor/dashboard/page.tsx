import ServiceProviderDashboard from "@/app/shared/service-provider/dashboard";
import { fetchTransactions } from "@/lib/transaction.helper";


export default function ServiceProviderDashboardPage () {

    const transactions = fetchTransactions('requestId');

    return (
        <ServiceProviderDashboard assetDetails={undefined} />
    )
}

