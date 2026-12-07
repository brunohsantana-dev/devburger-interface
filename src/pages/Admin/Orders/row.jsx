import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import Box from '@mui/material/Box'
import Collapse from '@mui/material/Collapse'
import IconButton from '@mui/material/IconButton'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Typography from '@mui/material/Typography'
import PropTypes from 'prop-types'
import { Fragment, useId, useState } from 'react'

import { api } from '../../../services/api'
import { formatDate } from '../../../utils/formatDate'
import { orderStatusOptions } from './orderStatus'
import { SelectStatus } from './styles'

export function Row({ row, setOrders }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const detailsId = useId()

  async function newStatusOrder(id, status) {
    try {
      setLoading(true)

      await api.put(`/orders/${id}`, { status })

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === id ? { ...order, status } : order,
        ),
      )
    } catch (error) {
      console.error('Erro ao atualizar status do pedido:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Fragment>
      <TableRow
        sx={{
          '& > .MuiTableCell-root': {
            borderBottom: 'unset',
          },
        }}
      >
        <TableCell>
          <IconButton
            aria-label={open ? 'Fechar detalhes' : 'Abrir detalhes'}
            aria-expanded={open}
            aria-controls={detailsId}
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>

        <TableCell component="th" scope="row">
          {row.orderId}
        </TableCell>

        <TableCell align="right">{row.name}</TableCell>

        <TableCell align="right">{formatDate(row.date)}</TableCell>

        <TableCell align="right">
          <SelectStatus
            options={orderStatusOptions.filter((status) => status.id !== 0)}
            placeholder="Status"
            value={
              orderStatusOptions.find(
                (status) => status.value === row.status,
              ) ?? null
            }
            menuPortalTarget={document.body}
            menuPosition="fixed"
            menuPlacement="auto"
            styles={{
              menuPortal: (base) => ({
                ...base,
                zIndex: 9999,
              }),
            }}
            isLoading={loading}
            isDisabled={loading}
            onChange={(selectedOption) => {
              if (selectedOption) {
                newStatusOrder(row.orderId, selectedOption.value)
              }
            }}
          />
        </TableCell>
      </TableRow>

      <TableRow id={detailsId}>
        <TableCell
          style={{
            paddingBottom: 0,
            paddingTop: 0,
          }}
          colSpan={5}
        >
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                Produtos do Pedido
              </Typography>

              <Table size="small" aria-label="Produtos do pedido">
                <TableHead>
                  <TableRow>
                    <TableCell>Quantidade</TableCell>
                    <TableCell>Produto</TableCell>
                    <TableCell>Categoria</TableCell>
                    <TableCell>Imagem</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {row.products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell component="th" scope="row">
                        {product.quantity}
                      </TableCell>

                      <TableCell>{product.name}</TableCell>

                      <TableCell>{product.category}</TableCell>

                      <TableCell>
                        <img
                          src={product.url}
                          alt={product.name}
                          style={{
                            width: 60,
                            height: 60,
                            objectFit: 'cover',
                            borderRadius: 8,
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </Fragment>
  )
}

Row.propTypes = {
  orders: PropTypes.array.isRequired,
  setOrders: PropTypes.func.isRequired,
  row: PropTypes.shape({
    orderId: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    products: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
        price: PropTypes.string.isRequired,
        quantity: PropTypes.number.isRequired,
        url: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
}
