import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Card = styled.div`
  padding: 8px;
  border: 1px solid ${variaveis.verde};
  background-color: ${variaveis.cinzaClaro};
  color: ${variaveis.verde};
  border-radius: 8px;
`

export const Contador = styled.span`
  font-weight: bold;
  font-size: 24px;
  display: block;
`

export const Label = styled.span`
  font-size: 14px;
`
