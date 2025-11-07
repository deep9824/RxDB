export const articleSchema = {
  version: 0,
  primaryKey: 'id',
  type: 'object',
  properties: {
    id: {
      type: 'string',
      maxLength: 100
    },
    name: {
      type: 'string'
    },
    qty: {
      type: 'number'
    },
    selling_price: {
      type: 'number'
    },
    business_id: {
      type: 'string',
      maxLength: 100
    },
    created: {
      type: 'string',
      format: 'date-time'
    }
  },
  required: ['id', 'name', 'qty', 'selling_price', 'business_id', 'created'],
  indexes: ['name', 'business_id']
};