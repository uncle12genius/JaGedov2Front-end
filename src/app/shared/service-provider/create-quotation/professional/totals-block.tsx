import { QuoteInput } from '../quote-forms/quote-input';
import { Text } from 'rizzui';
import { useFormContext } from 'react-hook-form';
import {
  FirstTableType,
  SecondTableType,
} from '@/utils/create-quotation.schema';

const TotalsBlock = () => {
  const { register, watch, getValues } = useFormContext();

  let totalExpenses = watch(`secondTable`).reduce(
    (acc: number, item: SecondTableType) => {
      // if (!item.numberOfHours || !item.ratePerHour) return acc;
      return acc + item.amount;
    },
    0
  );

  let subTotal = watch(`firstTable`).reduce(
    (acc: number, item: FirstTableType) => {
      if (!item.numberOfHours || !item.ratePerHour) return acc;
      return acc + item.numberOfHours * item.ratePerHour;
    },
    0
  );

  let grandTotal = totalExpenses + subTotal;
  let wht = 0.05 * grandTotal;
  let withholdingTax = 0.05 * grandTotal;
  let jagedoComm = 0.1 * grandTotal;
  let spPayable = grandTotal - wht - jagedoComm;

  getValues().thirdTable.professionalFees = subTotal;
  getValues().thirdTable.expenses = totalExpenses;
  getValues().thirdTable.totalAmount = grandTotal;
  getValues().thirdTable.wht = wht;
  getValues().thirdTable.withholdingTax = withholdingTax;
  getValues().thirdTable.jagedoCommission = jagedoComm;
  getValues().thirdTable.payableToServiceProvider = spPayable;

  return (
    <>
      <div className="b-2 mt-12 grid min-h-10 grid-cols-2 grid-cols-2 gap-0 border-b border-t border-muted dark:border-muted/20">
        <div className="col-span-1 p-2">
          <Text className="text-center font-semibold text-gray-900">
            Total Expenses Cost
          </Text>
        </div>
        <div className="col-span-1 p-2">
          <QuoteInput
            inputClassName="[&_input]:text-center"
            placeholder="total"
            {...register(`totalExpensesCost`)}
            value={totalExpenses ? totalExpenses : 0}
          />
        </div>
      </div>
      <div className="grid min-h-10 grid-cols-2 grid-cols-2 gap-0">
        <div className="col-span-1 p-2">
          <Text className="text-center font-semibold text-gray-900">
            Grand Total
          </Text>
        </div>
        <div className="col-span-1 p-2">
          <QuoteInput
            inputClassName="[&_input]:text-center"
            placeholder="total"
            {...register(`grandTotal`)}
            value={grandTotal ? grandTotal : 0}
          />
        </div>
      </div>
    </>
  );
};
{
  /* <div className="group grid grid-cols-2 gap-0 border-b border-muted dark:border-muted/20"> */
}

export default TotalsBlock;
