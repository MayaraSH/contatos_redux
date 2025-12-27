import * as S from './styles'

export type Props = {
  legenda: string
  valor?: number
}

const FiltroCard = ({ legenda, valor }: Props) => {
  return (
    <S.Card>
      <S.Contador>{valor}</S.Contador>
      <S.Label>{legenda}</S.Label>
    </S.Card>
  )
}

export default FiltroCard
