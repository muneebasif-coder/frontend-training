import { Table } from 'antd'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { useApp } from './AppContext.jsx'
import { exportCsv } from './exportCsv.js'
import { fetchInspections, pageSize } from './inspectionsSlice.js'
import StatusFilter from './StatusFilter.jsx'

const columns = [
  { title: 'ID', dataIndex: 'id' },
  { title: 'Inspector', dataIndex: 'firstName' },
  { title: 'Score', dataIndex: 'age' },
  { title: 'Status', dataIndex: 'role' },
]

function InspectionsPage() {
  const { items, total, status: loading } = useSelector(state => state.inspections)
  const dispatch = useDispatch()
  const { user } = useApp()
  const [params, setParams] = useSearchParams()

  const page = Number(params.get('page')) || 1
  const sort = params.get('sort') || ''
  const order = params.get('order') || ''
  const status = params.get('status') || ''

  useEffect(() => {
    const request = dispatch(fetchInspections({ page, sort, order, status }))
    return () => request.abort()
  }, [dispatch, page, sort, order, status])

  function updateUrl(changes) {
    const next = Object.entries({ page, sort, order, status, ...changes })
    setParams(next.filter(([, value]) => value))
  }

  function handleTableChange(pagination, filters, sorter, { action }) {
    updateUrl({
      page: action === 'sort' ? 1 : pagination.current,
      sort: sorter.order ? sorter.field : '',
      order: sorter.order || '',
    })
  }

  return (
    <section>
      <h2>Inspections</h2>
      <StatusFilter status={status} onChange={value => updateUrl({ status: value, page: 1 })} />{' '}
      {user.role === 'admin' && <button onClick={() => exportCsv(items)}>Export</button>}
      {loading === 'error' ? (
        <p role="alert">Could not load inspections. Please try again later.</p>
      ) : (
        <Table
          rowKey="id"
          columns={columns.map(column => ({
            ...column,
            sorter: true,
            sortOrder: column.dataIndex === sort ? order : null,
          }))}
          dataSource={items}
          loading={loading === 'loading'}
          pagination={{ current: page, pageSize, total, showSizeChanger: false }}
          onChange={handleTableChange}
        />
      )}
    </section>
  )
}

export default InspectionsPage
