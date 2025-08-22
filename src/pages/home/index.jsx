import React from 'react'
import { Button } from '../../components/Button'
import { Header } from '../../components/Header'
import { Container, Title, Highlight, TextContent } from './styles' 
import banner from '../../assets/banner-dio.png'
import { useNavigate } from 'react-router-dom'


const Home = () => {
  const navigate = useNavigate();

  const handleClickSignIn = () => {
    navigate('/login')
  }

  return (
    <div>
      <Header/>
       <Container>
        <div>
          <Title>            
            <Highlight>
              Implemente <br/>
            </Highlight>
            o seu futuro global agora!
          </Title>
          <TextContent>
            Domine as tecnologias utilizadas pelas 
            empresas mais inovadoras do mundo e encare seu novo desafio profissional, evoluindo em comunidade com os melhores experts.
          </TextContent>
          <Button title="Começar agora!" variant="secondary" onClick={handleClickSignIn}></Button>
        </div>

        <div>
          <img src={banner} alt="banner da plataforma dio" />
        </div>
       </Container>
    </div>
  )
}
export {Home}
 