import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import { useEffect, useState } from 'react'
import { api } from '../../../services/api'
import { orderStatusOptions } from './orderStatus'
import { Row } from './row'
import { Filter, FilterOption } from './styles'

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
  const [filteredOrders, setFilteredOrders] = useState([])
  const [activeStatus, setActiveStatus] = useState(0)
  const [rows, setRows] = useState([])

  // Busca os pedidos na API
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

  // Sincroniza os pedidos com o filtro selecionado
  useEffect(() => {
    if (activeStatus === 0) {
      setFilteredOrders(orders)
    } else {
      const selectedStatus = orderStatusOptions.find(
        (status) => status.id === activeStatus,
      )

      const newOrders = orders.filter(
        (order) => order.status === selectedStatus?.value,
      )

      setFilteredOrders(newOrders)
    }
  }, [orders, activeStatus])

  // Prepara as linhas da tabela
  useEffect(() => {
    const newRows = filteredOrders.map((order) => createData(order))

    setRows(newRows)
  }, [filteredOrders])

  // Altera o filtro ativo
  function handleStatus(status) {
    setActiveStatus(status.id)
  }

  return (
    <>
      <Filter>
        {orderStatusOptions.map((status) => (
          <FilterOption
            key={status.id}
            $isActiveStatus={activeStatus === status.id}
            onClick={() => handleStatus(status)}
          >
            {status.label}
          </FilterOption>
        ))}
      </Filter>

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
    </>
  )
}
