import { useDispatch, useSelector } from 'react-redux'
import FiltroCard from '../../components/FiltroCard'
import * as S from './styles'
import { RootState } from '../../store'
import { alteraTermo } from '../../store/reducers/contatos'

const BarraLateral = () => {
  const dispatch = useDispatch()
  const { termo, itens } = useSelector((state: RootState) => state.contatos)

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

  return (
    <S.Aside>
      <div>
        <S.Campo
          id="busca-contatos"
          name="busca"
          type="text"
          placeholder="Buscar"
          value={termo}
          onChange={(e) => dispatch(alteraTermo(e.target.value))}
        />
        <S.Filtros>
          <FiltroCard valor={contatosFiltrados.length} legenda="contatos" />
        </S.Filtros>
      </div>
    </S.Aside>
  )
}

export default BarraLateral
