import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from 'yup'
import Logo from '../../assets/login-page/logo.png'
import { Button } from '../../components/Button'
import { api } from '../../services/api'
import {
  Container,
  Form,
  InputContainer,
  LeftContainer,
  NavigationLink,
  RightContainer,
  Title,
} from './styles'

export function Register() {
  const navigate = useNavigate()
  const schema = yup
    .object({
      name: yup.string().required('Nome obrigatorio'),
      email: yup
        .string()
        .email('Digite um email valido')
        .required('Email obrigatorio'),
      password: yup
        .string()
        .min(6, 'A senha deve contem pelo menos 6 caracteres')
        .required('Senha obrigatoria'),
      confirmPassword: yup
        .string()
        .oneOf([yup.ref('password')], 'As senhas precisam ser iguais')
        .required('Confirme sua senha'),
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
    try {
      const { status, data: responseData } = await api.post(
        '/users',
        {
          name: data.name,
          email: data.email,
          password: data.password,
        },
        {
          validateStatus: () => true,
        },
      )

      if (status === 201) {
        setTimeout(() => {
          navigate('/login')
        }, 2000)

        toast.success('Conta criada com sucesso!')
      } else if (
        status === 400 &&
        responseData?.message === 'email already in use'
      ) {
        toast.error('E-mail já cadastrado. Efetue login.')
      } else {
        toast.error('Não foi possível realizar o cadastro.')
      }
    } catch {
      toast.error('Erro de conexão. Tente novamente.')
    }
  }

  return (
    <Container>
      <LeftContainer>
        <img src={Logo} alt="logo-devburger" />
      </LeftContainer>
      <RightContainer>
        <Title>Criar Conta</Title>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <InputContainer>
            <label htmlFor="name">Nome</label>
            <input id="name" type="text" {...register('name')} />
            <p>{errors?.name?.message}</p>
          </InputContainer>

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

          <InputContainer>
            <label htmlFor="password">Confirmar Senha</label>
            <input
              id="password"
              type="password"
              {...register('confirmPassword')}
            />
            <p>{errors?.confirmPassword?.message}</p>
          </InputContainer>

          <Button type="submit">Criar Conta</Button>
        </Form>
        <p>
          Já possui conta?{' '}
          <NavigationLink to="/login">Clique aqui</NavigationLink>
        </p>
      </RightContainer>
    </Container>
  )
}
