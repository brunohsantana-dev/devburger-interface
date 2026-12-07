import { Link as ReactLink } from 'react-router-dom'
import styled from 'styled-components'

import BackgroundLogin from '../../assets/login-page/leftwallpaper.jpg'
import BackgroundRight from '../../assets/login-page/rightwallpaper.png'

export const Link = styled.span`
color: #fff;
    font-size: 18px;
    font-weight: 800;
`

export const Container = styled.div`
display: flex;
min-height: 100vh;
width: 100vw;
`

export const LeftContainer = styled.div`
background: url('${BackgroundLogin}');
background-size: cover;
background-position: center;


width: 100%;
max-width: 50%;
display: flex;
align-items: center;
justify-content: center;

img {

    width: 80%;
}
`

export const RightContainer = styled.div`

display: flex;
justify-content: center;
align-items: center;
flex-direction: column;

width: 100%;
max-width: 50%;

background: url('${BackgroundRight}');
background-color: #1e1e1e;

p{
    color: #fff;
    font-size: 18px;
    font-weight: 800;

    a{
        text-decoration: underline;
    }
}


`

export const Title = styled.h2`
    font-family: 'Road Rage', sans-serif;
    font-size: 40px;
    color: ${(props) => props.theme.purple};

    span {
        color: ${(props) => props.theme.purple};
        font-family: 'Road Rage', sans-serif;
    }
`

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    width: 100%;
    max-width: 400px;
`

export const InputContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;

    input {
        width: 100%;
        border: none;
        height: 52px;
        border-radius: 5px;
        padding: 0 16px;
    }

    label {
        font-size: 18px;
        font-weight: 600;
        color: #ffffff;

    }

    p {
        font-size: 14px;
        line-height: 80%;
        color: #cf3057;
        font-weight: 600;
        height: 10px;

    }
`
export const NavigationLink = styled(ReactLink)`
  text-decoration: none;
  color: #fff;
`
