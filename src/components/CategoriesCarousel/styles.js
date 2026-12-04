import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const Container = styled.div`
margin-bottom: 40px;
.carousel-item {
    padding-right: 40px;
}

padding-left: 30px;

`

export const Title = styled.h2`
font-size: 32px;
color: ${(props) => props.theme.purple};
padding-bottom: 12px; 
text-align: center;
position: relative;
font-weight: 800;
margin-top: 30px;
margin-bottom: 40px;
&::after {
    content: '';
    position: absolute;
    bottom: 0;
    width: 56px;
    height: 4px;
    background-color: ${(props) => props.theme.purple};
    left: calc(50% - 28px);

}

`

export const ContainerItems = styled.div`
display: flex;
align-items: center;
justify-content: center;
background-image: url('${({ $imageUrl }) => $imageUrl}');
background-size: cover;
display: flex;
min-height: 160px;
background-size: cover;
background-position: center;
padding: 20px 10px;
width: 100%;
height: 250px; 
border-radius: 20px;


`
export const CategoryButton = styled(Link)`
    color: #ffffff;
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px 30px;
    border-radius: 30px;
    font-size: 22.5px;
    font-weight: bold;
    margin-top: 50px;
    text-decoration: none;

    &:hover {
        background-color: ${(props) => props.theme.purple};
    }
`
