export const businessSchema = {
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
    created: {
      type: 'string',
      format: 'date-time'
    }
  },
  required: ['id', 'name', 'created'],
  indexes: ['name']
};