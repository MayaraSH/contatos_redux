import { useState } from 'react'
import { useDispatch } from 'react-redux'

import * as S from './styles'

import { remover, editar } from '../../store/reducers/contatos'
import ContatoClass from '../../models/contato'
import { Botao, BotaoSalvar } from '../../styles/global_styles'

type Props = ContatoClass

const Contato = ({
  nome: nomeOriginal,
  email: emailOriginal,
  telefone: telefoneOriginal,
  id
}: Props) => {
  const dispatch = useDispatch()
  const [estaEditando, setEstaEditando] = useState(false)
  const [nome, setNome] = useState(nomeOriginal)
  const [email, setEmail] = useState(emailOriginal)
  const [telefone, setTelefone] = useState(telefoneOriginal)

  function cancelarEdicao() {
    setEstaEditando(false)
    setNome(nomeOriginal)
    setEmail(emailOriginal)
    setTelefone(telefoneOriginal)
  }

  return (
    <S.Card>
      {estaEditando ? (
        <>
          <label htmlFor={`nome-${id}`}>
            <input
              id={`nome-${id}`}
              name="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                marginBottom: '8px',
                fontSize: '18px',
                fontWeight: 'bold',
                border: '1px solid #666',
                borderRadius: '8px'
              }}
            />
          </label>
          <label htmlFor={`email-${id}`}>
            <input
              id={`email-${id}`}
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                marginBottom: '8px',
                fontSize: '14px',
                border: '1px solid #666',
                borderRadius: '8px'
              }}
            />
          </label>
          <label htmlFor={`telefone-${id}`}>
            <input
              id={`telefone-${id}`}
              name="telefone"
              type="tel"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                marginBottom: '16px',
                fontSize: '14px',
                border: '1px solid #666',
                borderRadius: '8px'
              }}
            />
          </label>
        </>
      ) : (
        <>
          <S.Nome>{nome}</S.Nome>
          <S.Info>
            <strong>E-mail:</strong> {email}
          </S.Info>
          <S.Info>
            <strong>Telefone:</strong> {telefone}
          </S.Info>
        </>
      )}
      <S.BarraAcoes>
        {estaEditando ? (
          <>
            <BotaoSalvar
              onClick={() => {
                dispatch(
                  editar({
                    nome,
                    email,
                    telefone,
                    id
                  })
                )
                setEstaEditando(false)
              }}
            >
              Salvar
            </BotaoSalvar>
            <S.BotaoCancelarRemover onClick={cancelarEdicao}>
              Cancelar
            </S.BotaoCancelarRemover>
          </>
        ) : (
          <>
            <Botao onClick={() => setEstaEditando(true)}>Editar</Botao>
            <S.BotaoCancelarRemover onClick={() => dispatch(remover(id))}>
              Remover
            </S.BotaoCancelarRemover>
          </>
        )}
      </S.BarraAcoes>
    </S.Card>
  )
}

export default Contato
