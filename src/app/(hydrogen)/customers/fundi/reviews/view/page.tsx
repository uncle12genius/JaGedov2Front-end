// import ContractorViewReviewComponent from '@/app/(hydrogen)/service-provider/contractor/reviews/view';
// import Rate from '@/components/ui/rate';
// import { metaObject } from '@/config/site.config';
// import apiRequest from '@/lib/apiService';
// import { fetchUserTransaction } from '@/lib/transaction.helper';
// import { Title } from 'rizzui';

// export const metadata = {
//   ...metaObject(),
// };
// //
// const fetchRating = async (ratingId: any) => {
//   try {
//     const ratings = await apiRequest({
//       method: 'GET',
//       endpoint: `/ratings/${ratingId}`,
//     });
//     return ratings;
//   } catch (error) {
//     console.error('Failed to fetch transaction details:', error);
//     return null;
//   }
// };

// export default async function ReviewsPage({
//   searchParams,
// }: {
//   searchParams: any;
// }) {
//   const jobDetails = await fetchUserTransaction(searchParams.id);


//   const spRating = jobDetails;

//   return (
//     <>
//       <div className="flex justify-between">
//         <Title as="h4" className="mb-3.5 pb-5 font-semibold @2xl:mb-5">
//           RATING# {searchParams.id.toUpperCase()}
//         </Title>
//         <Rate
//           size="sm"
//           allowHalf={true}s
//           defaultValue={20}
//           disabled={true}
//           className="mb-3.5 mt-3 pb-5 font-semibold @2xl:mb-5"
//           // tooltips={['terrible', 'bad', 'normal', 'good', 'wonderful']}
//         />
//       </div>

//       <ContractorViewReviewComponent
//         spRating={undefined}
//         customerRating={undefined}
//       />
//     </>
//   );
// }
