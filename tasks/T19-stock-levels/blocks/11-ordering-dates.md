## Order and dates

The movement list arrives in no guaranteed order. Some callers pass movements sorted by date, some sorted by id, and the web store endpoint passes them in whatever order the database returns them after merging several partitions. The result must not depend on the order of the input: any permutation of the same movements must produce a deeply equal result.

Because the result is a sum of independent effects, a straightforward single pass over the list already satisfies this. Implementations must not, for example, stop processing a SKU when its running total reaches zero or goes negative, and must not apply rules that depend on whether a receipt came before or after a shipment. Running totals may go up and down freely during the pass; only the final sums matter.

The `date` field is informational. It records the business day on which the movement happened and is shown in audit screens, but `stockLevels` does not filter, sort, or group by date. Every counted movement in the input contributes to the result regardless of its date, including movements with dates in the future (which happen when a receipt is pre-registered for an expected delivery) and movements from many years ago. Callers that want stock as of a particular day filter the movement list themselves before calling the function; the historical stock report does exactly that.

The function must not read the current date or time, and must not parse or validate the date strings. A malformed date is not a reason to skip a movement, because dates play no part in the calculation.

The order of keys in the returned objects is not part of the contract. Consumers never rely on key order; the dashboard sorts rows itself, and the tests compare results with deep equality, which ignores key order. Implementations are free to build the result in whatever order is most convenient.
