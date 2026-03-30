import Titulo from '../../components/Titulo'
import { FotoUsuario } from './styles'

const Sidebar = () => (
  <aside>
    <FotoUsuario src="https://github.com/srhettich.png" alt="" />
    <Titulo fontSize={20}>Jean Eduardo</Titulo>
  </aside>
)

export default Sidebar
