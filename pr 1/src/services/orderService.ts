import api from '../lib/axios'

export type OrderItem = { name: string; qty: number; price: number }
export type Order = {
  _id: string
  restaurant: string
  customerName: string
  deliveryAddress: string
  items: OrderItem[]
  status: 'pending' | 'preparing' | 'on-the-way' | 'delivered' | 'cancelled'
  notes?: string
}

export async function listOrders(params?: { search?: string; status?: string }) {
  const { data } = await api.get<{ orders: Order[] }>('/orders', { params })
  return data.orders
}

export async function getOrder(id: string) {
  const { data } = await api.get<{ order: Order }>(`/orders/${id}`)
  return data.order
}

export async function createOrder(payload: Omit<Order, '_id'>) {
  const { data } = await api.post<{ order: Order }>('/orders', payload)
  return data.order
}

export async function updateOrder(id: string, payload: Partial<Omit<Order, '_id'>>) {
  const { data } = await api.put<{ order: Order }>(`/orders/${id}`, payload)
  return data.order
}

export async function deleteOrder(id: string) {
  const { data } = await api.delete<{ message: string }>(`/orders/${id}`)
  return data
}
