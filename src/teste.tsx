import styled from 'styled-components'

type BotaoProps = {
  principal: boolean
  fontSize?: string
}

const Botao = styled.button<BotaoProps>`
  background-color: ${(props) => (props.principal ? 'green' : 'blue')};
  font-size: ${(props) => props.fontSize || '16px'};
`
// No font-size foi feito o uso de FALLBACK >>>>
// (caso o props seja undefined o valor será o passado após as barras)

const BotaoPerigo = styled(Botao)`
  background-color: red;
  color: #fff;
`

export function Teste() {
  return (
    <>
      <Botao principal>Clique Aqui</Botao>
      <Botao principal={false}>Pode clicar</Botao>
      <BotaoPerigo fontSize="20px" principal={false}>
        Não clique
      </BotaoPerigo>
    </>
  )
}
