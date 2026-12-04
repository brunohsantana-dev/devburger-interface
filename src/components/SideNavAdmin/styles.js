import { NavLink as RouterNavLink } from 'react-router-dom'
import styled from 'styled-components'

export const Container = styled.nav`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  background-color: ${(props) => props.theme.black};

  img {
    display: block;
    width: 60%;
    margin: 40px auto;
  }
`

export const NavLinkContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`

export const NavLink = styled(RouterNavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  text-decoration: none;
  color: ${(props) => props.theme.white};
  background-color: transparent;
  transition: background-color 200ms;

  &.active {
    background-color: ${(props) => props.theme.purple};
  }

  &:hover {
    background-color: ${(props) => props.theme.purple};
  }
`

export const Footer = styled.footer`
  width: 100%;
  margin-top: auto;
`
