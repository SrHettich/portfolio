import Paragrafo from '../../components/Paragrafo'
import Titulo from '../../components/Titulo'
import { GithubSecao } from './styles'

const Sobre = () => (
  <section>
    <Titulo fontSize={16}>Sobre mim</Titulo>
    <Paragrafo tipo="principal">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque neque
      eaque sunt hic ratione ipsa illo vel. Adipisci, eveniet doloribus.
      Reprehenderit recusandae quo cumque sed at assumenda, iure maiores
      possimus.
    </Paragrafo>
    <GithubSecao>
      <img src="https://github-readme-stats-sigma-five.vercel.app/api?username=srhettich&show_icons=true&theme=dracula" />
      <img src="https://github-readme-stats-sigma-five.vercel.app/api/top-langs/?username=srhettich&layout=compact&theme=dracula" />
    </GithubSecao>
  </section>
)

export default Sobre
