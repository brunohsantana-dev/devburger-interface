import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from 'yup'
import Logo from '../../assets/login-page/logo.png'
import { Button } from '../../components/Button'
import { useUser } from '../../hooks/UserContext'
import { api } from '../../services/api'
import {
  Container,
  Form,
  InputContainer,
  LeftContainer,
  Link,
  NavigationLink,
  RightContainer,
  Title,
} from './styles'

export function Login() {
  const navigate = useNavigate()
  const { putUserData } = useUser()

  const schema = yup
    .object({
      email: yup
        .string()
        .email('Digite um email valido')
        .required('Email obrigatorio'),
      password: yup
        .string()
        .min(6, 'A senha deve contem pelo menos 6 caracteres')
        .required('Senha obrigatoria'),
    })
    .required()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })
  const onSubmit = async (data) => {
    const { data: userData } = await toast.promise(
      api.post('/sessions', {
        email: data.email,
        password: data.password,
      }),
      {
        pending: 'Verificando dados',
        success: {
          render() {
            setTimeout(() => {
              if (userData?.admin) {
                navigate('/admin/pedidos')
              } else {
                navigate('/')
              }
            }, 2000)

            return 'Seja bem-vindo!'
          },
        },
        error: 'Email ou senha incorretos',
      },
    )
    putUserData(userData)
  }

  return (
    <Container>
      <LeftContainer>
        <img src={Logo} alt="logo-devburger" />
      </LeftContainer>
      <RightContainer>
        <Title>
          Ola, seja bem vindo ao <span>Dev Burger!</span>
          <br /> Acesse com o seu <span>Login e Senha</span>.
        </Title>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <InputContainer>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" {...register('email')} />
            <p>{errors?.email?.message}</p>
          </InputContainer>

          <InputContainer>
            <label htmlFor="password">Senha</label>
            <input id="password" type="password" {...register('password')} />
            <p>{errors?.password?.message}</p>
          </InputContainer>

          <Button type="submit">Entrar</Button>

          <Link>Esqueci minha senha</Link>
        </Form>
        <p>
          Nao possui conta?{' '}
          <NavigationLink to="/cadastro">Clique aqui</NavigationLink>
        </p>
      </RightContainer>
    </Container>
  )
}
