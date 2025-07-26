import axios, { SHOP_APP_URL } from '@/lib/axios';
import AdminOrdersSlider from '../../service-provider/dashboard/admin-orders-slider';
// import { useEffect, useState } from 'react';

export default function OrdersView() {
  // const [orders, setOrders] = useState([]);
  // useEffect(() => {
  //   const fetchOrders = async () => {
  //     try {
  //       const res = await axios.get(
  //         `${process.env.NEXT_PUBLIC_DOMAIN}/orderDetails`
  //       );
  //       const data = await res.data;
  //       console.log(data.data, 'orders');
  //       setOrders(data.data);
  //       return data;
  //     } catch (error) {
  //       console.error('Failed to fetch orders:', error);
  //       return null;
  //     }
  //   };
  
  //   const orders = fetchOrders();
    
  // }, []);

  return <>
    <AdminOrdersSlider className="h-[320px] @sm:h-[320px]  @7xl:col-span-4 @7xl:col-start-auto @7xl:row-start-auto" />
  </>;
}
