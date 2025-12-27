import { useSelector } from 'react-redux'
import Contato from '../../components/Contato'
import { RootState } from '../../store'

import * as S from './styles'

const ListaDeContatos = () => {
  const { itens, termo } = useSelector((state: RootState) => state.contatos)

  const filtraContatos = () => {
    if (termo.length === 0) {
      return itens
    }

    return itens.filter(
      (item: { nome: string; email: string; telefone: string }) =>
        item.nome.toLowerCase().includes(termo.toLowerCase()) ||
        item.email.toLowerCase().includes(termo.toLowerCase()) ||
        item.telefone.toLowerCase().includes(termo.toLowerCase())
    )
  }

  const contatosFiltrados = filtraContatos()
  const mensagem =
    termo.length > 0
      ? `${contatosFiltrados.length} contato(s) encontrado(s) para "${termo}"`
      : `${contatosFiltrados.length} contato(s) cadastrado(s)`

  return (
    <S.Container>
      <S.Resultado>{mensagem}</S.Resultado>
      <ul>
        {contatosFiltrados.map((c: (typeof contatosFiltrados)[0]) => (
          <li key={c.id}>
            <Contato
              id={c.id}
              nome={c.nome}
              email={c.email}
              telefone={c.telefone}
            />
          </li>
        ))}
      </ul>
    </S.Container>
  )
}

export default ListaDeContatos
