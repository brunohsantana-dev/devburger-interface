import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const HomeLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 12px 20px;
  margin: 24px 40px;
  border-radius: 8px;

  background-color: ${(props) => props.theme.purple};
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;

  transition: background-color 0.2s;

  &:hover {
    background-color: #6f357c;
  }
`
