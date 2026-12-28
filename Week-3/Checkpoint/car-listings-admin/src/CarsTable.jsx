import { Table } from 'antd'
import { memo } from 'react'

const columns = [
  { title: 'ID', dataIndex: 'id', width: 100 },
  { title: 'Make', dataIndex: 'make', width: 200 },
  { title: 'Model', dataIndex: 'model', width: 200 },
  { title: 'Year', dataIndex: 'year', width: 100 },
  { title: 'Price', dataIndex: 'price', width: 150, render: price => `$${price.toLocaleString()}` },
]

function CarsTable({ cars, virtual }) {
  return (
    <Table
      virtual={virtual}
      rowKey="id"
      columns={columns}
      dataSource={cars}
      pagination={false}
      scroll={{ x: 750, y: 500 }}
    />
  )
}

export default memo(CarsTable)
