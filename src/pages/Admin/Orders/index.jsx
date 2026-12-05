import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import { useEffect, useState } from 'react'

import { api } from '../../../services/api'
import { Row } from './row'

function createData(order) {
  return {
    name: order.user.name,
    orderId: order._id,
    date: order.createdAt,
    status: order.status,
    products: order.products,
  }
}

export function Orders() {
  const [orders, setOrders] = useState([])
  const [rows, setRows] = useState([])

  useEffect(() => {
    async function loadOrders() {
      try {
        const { data } = await api.get('/orders')

        const sortedOrders = [...data].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        )

        setOrders(sortedOrders)
      } catch (error) {
        console.error('Erro ao buscar pedidos:', error.response?.data ?? error)
      }
    }

    loadOrders()
  }, [])

  useEffect(() => {
    const newRows = orders.map((order) => createData(order))

    setRows(newRows)
  }, [orders])

  return (
    <TableContainer component={Paper}>
      <Table aria-label="Tabela de pedidos">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>Pedido</TableCell>
            <TableCell align="right">Cliente</TableCell>
            <TableCell align="right">Data do Pedido</TableCell>
            <TableCell align="right">Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row) => (
            <Row
              key={row.orderId}
              row={row}
              orders={orders}
              setOrders={setOrders}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
