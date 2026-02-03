import React, { useEffect, useMemo, useState } from 'react'
import {
  createOrder,
  deleteOrder,
  listOrders,
  Order,
  OrderItem,
  updateOrder
} from '../../services/orderService'

const EMPTY_ITEMS: OrderItem[] = [{ name: '', qty: 1, price: 0 }]

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  const [form, setForm] = useState({
    restaurant: '',
    customerName: '',
    deliveryAddress: '',
    items: EMPTY_ITEMS,
    status: 'pending' as Order['status'],
    notes: ''
  })

  const total = useMemo(() => {
    return form.items.reduce((sum, i) => sum + i.qty * i.price, 0)
  }, [form.items])

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await listOrders({ search, status })
      setOrders(data)
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [search, status])

  const resetForm = () => {
    setEditingId(null)
    setForm({
      restaurant: '',
      customerName: '',
      deliveryAddress: '',
      items: EMPTY_ITEMS,
      status: 'pending',
      notes: ''
    })
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.restaurant || !form.customerName || !form.deliveryAddress) {
      setError('Restaurant, customer, and address are required')
      return
    }

    if (form.items.some((i) => !i.name || i.qty <= 0 || i.price < 0)) {
      setError('Each item must have a name, qty > 0, and price >= 0')
      return
    }

    try {
      if (editingId) {
        await updateOrder(editingId, form)
        setSuccess('Order updated')
      } else {
        await createOrder(form)
        setSuccess('Order created')
      }
      resetForm()
      load()
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Save failed')
    }
  }

  const onEdit = (order: Order) => {
    setEditingId(order._id)
    setForm({
      restaurant: order.restaurant,
      customerName: order.customerName,
      deliveryAddress: order.deliveryAddress,
      items: order.items.length ? order.items : EMPTY_ITEMS,
      status: order.status,
      notes: order.notes || ''
    })
  }

  const onDelete = async (id: string) => {
    if (!confirm('Delete this order?')) return
    try {
      await deleteOrder(id)
      load()
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Delete failed')
    }
  }

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { name: '', qty: 1, price: 0 }] })
  }

  const updateItem = (index: number, field: keyof OrderItem, value: any) => {
    const next = form.items.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    setForm({ ...form, items: next })
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Orders</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="border rounded p-4 bg-white">
          <h2 className="font-semibold mb-3">{editingId ? 'Edit' : 'Create'} Order</h2>
          {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
          {success && <div className="text-sm text-green-600 mb-2">{success}</div>}

          <form onSubmit={onSubmit} className="space-y-3">
            <div>
              <label className="block text-sm">Restaurant</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={form.restaurant}
                onChange={(e) => setForm({ ...form, restaurant: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm">Customer Name</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm">Delivery Address</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={form.deliveryAddress}
                onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm">Status</label>
              <select
                className="w-full border rounded px-3 py-2"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as Order['status'] })}
              >
                <option value="pending">Pending</option>
                <option value="preparing">Preparing</option>
                <option value="on-the-way">On the way</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm">Notes</label>
              <textarea
                rows={2}
                className="w-full border rounded px-3 py-2"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm">Items</label>
                <button type="button" onClick={addItem} className="text-xs underline">
                  Add item
                </button>
              </div>
              <div className="space-y-2 mt-2">
                {form.items.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-2">
                    <input
                      placeholder="Item"
                      className="border rounded px-2 py-1"
                      value={item.name}
                      onChange={(e) => updateItem(idx, 'name', e.target.value)}
                    />
                    <input
                      type="number"
                      min={1}
                      className="border rounded px-2 py-1"
                      value={item.qty}
                      onChange={(e) => updateItem(idx, 'qty', Number(e.target.value))}
                    />
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      className="border rounded px-2 py-1"
                      value={item.price}
                      onChange={(e) => updateItem(idx, 'price', Number(e.target.value))}
                    />
                  </div>
                ))}
              </div>
              <div className="text-xs text-slate-500 mt-2">Total: ${total.toFixed(2)}</div>
            </div>

            <div className="flex gap-2">
              <button className="px-4 py-2 bg-primary text-white rounded">
                {editingId ? 'Update' : 'Create'}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="px-4 py-2 border rounded">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="lg:col-span-2">
          <div className="flex flex-col md:flex-row gap-3 mb-4">
            <input
              placeholder="Search by restaurant or customer"
              className="border rounded px-3 py-2 flex-1"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="border rounded px-3 py-2"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="preparing">Preparing</option>
              <option value="on-the-way">On the way</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {loading ? (
            <div className="p-4 border rounded">Loading...</div>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o._id} className="border rounded p-4 bg-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold">{o.restaurant}</div>
                      <div className="text-sm text-slate-600">
                        {o.customerName} · {o.deliveryAddress}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">Status: {o.status}</div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => onEdit(o)} className="text-sm underline">
                        Edit
                      </button>
                      <button onClick={() => onDelete(o._id)} className="text-sm text-red-600">
                        Delete
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 text-sm">
                    Items: {o.items.map((i) => `${i.name} x${i.qty}`).join(', ')}
                  </div>
                </div>
              ))}
              {!orders.length && <div className="text-sm text-slate-500">No orders yet.</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
