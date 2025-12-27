import BotaoAdicionar from '../../components/BotaoAdicionar'
import BarraLateral from '../../containers/BarraLateral'
import ListaDeContatos from '../../containers/ListaDeContatos'
import * as S from './styles'

const Home = () => (
  <S.Container>
    <BarraLateral />
    <ListaDeContatos />
    <BotaoAdicionar />
  </S.Container>
)

export default Home
