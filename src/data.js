import { makeIndex } from "./lib/utils.js";

export function initData(sourceData) {
  const sellers = makeIndex(
    sourceData.sellers,
    "id",
    (v) => `${v.first_name} ${v.last_name}`,
  );
  const customers = makeIndex(
    sourceData.customers,
    "id",
    (v) => `${v.first_name} ${v.last_name}`,
  );
  const data = sourceData.purchase_records.map((item) => ({
    id: item.receipt_id,
    date: item.date,
    seller: sellers[item.seller_id],
    customer: customers[item.customer_id],
    total: item.total_amount,
  }));
  const getIndexes = async () => {
    return { sellers, customers };
  };

  const getRecords = async (query = {}) => {
    const limit = parseInt(query.limit) || data.length;
    const page = parseInt(query.page) || 1;
    const skip = (page - 1) * limit;
    return {
      total: data.length,
      items: data.slice(skip, skip + limit),
    };
  };
  return {
    getIndexes,
    getRecords,
  };
}
