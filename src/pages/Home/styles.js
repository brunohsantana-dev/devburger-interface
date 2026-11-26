import styled from 'styled-components'
import BannerHome from '../../assets/login-page/banner-home.svg'
import Background from '../../assets/login-page/rightwallpaper.png'

export const Banner = styled.div`
background: url('${BannerHome}');
background-size: cover;
background-position: center;
height: 480px;

h1 {
    font-family: 'Road Rage', sans-serif;
    font-size: 80px;
    color: #f4f4f4;
    position: absolute;
    right: 20%;
    top: 10%;
}
`

export const Container = styled.section`
  background-image:
    linear-gradient(
      rgba(255, 255, 255, 0.5),
      rgba(255, 255, 255, 0.5)
    ),
    url('${Background}');

  background-size: 100% 100%, 800px auto;
  background-repeat: no-repeat, repeat;
  background-position: center, center;

  min-height: 500px;
`

export const Content = styled.div`

`
