import { FormEvent, SetStateAction, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import {
  BotaoSalvar,
  Campo,
  MainContainer,
  Titulo
} from '../../styles/global_styles'
import { Form } from './styles'
import { cadastrar } from '../../store/reducers/contatos'

const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()

    dispatch(
      cadastrar({
        nome,
        email,
        telefone
      })
    )
    navigate('/')
  }

  return (
    <MainContainer>
      <Titulo>Novo contato</Titulo>
      <Form onSubmit={cadastrarContato}>
        <Campo
          id="nome"
          name="nome"
          value={nome}
          onChange={(evento: { target: { value: SetStateAction<string> } }) =>
            setNome(evento.target.value)
          }
          type="text"
          placeholder="Nome completo"
          required
        />
        <Campo
          id="email"
          name="email"
          value={email}
          onChange={(evento: { target: { value: SetStateAction<string> } }) =>
            setEmail(evento.target.value)
          }
          type="email"
          placeholder="E-mail"
          required
        />
        <Campo
          id="telefone"
          name="telefone"
          value={telefone}
          onChange={(evento: { target: { value: SetStateAction<string> } }) =>
            setTelefone(evento.target.value)
          }
          type="tel"
          placeholder="Telefone"
          required
        />
        <BotaoSalvar type="submit">Cadastrar</BotaoSalvar>
      </Form>
    </MainContainer>
  )
}

export default Formulario
