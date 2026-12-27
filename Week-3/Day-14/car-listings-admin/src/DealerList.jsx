import { Table } from 'antd'
import { Link, useSearchParams } from 'react-router-dom'
import { authApi } from './authApi.js'
import { toDealers } from './dealers.js'
import { useFetch } from './useFetch.js'

const pageSize = 10

const columns = [
  { title: 'Name', dataIndex: 'name', render: (name, dealer) => <Link to={`/dealers/${dealer.id}`}>{name}</Link> },
  { title: 'Email', dataIndex: 'email' },
  { title: 'Phone', dataIndex: 'phone' },
  { title: 'City', dataIndex: 'city' },
]

function DealerList() {
  const [params, setParams] = useSearchParams()
  const page = Number(params.get('page')) || 1
  const skip = (page - 1) * pageSize
  const { data, status } = useFetch(`/users?limit=${pageSize}&skip=${skip}&select=company,email,phone,address`, toDealers, authApi)

  if (status === 'error') return <p role="alert">Could not load dealers. Please try again later.</p>

  return (
    <section>
      <h2>Dealers</h2>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data?.dealers}
        loading={status === 'loading'}
        pagination={{
          current: page,
          pageSize,
          total: data?.total,
          showSizeChanger: false,
          onChange: next => setParams({ page: next }),
        }}
      />
    </section>
  )
}

export default DealerList
