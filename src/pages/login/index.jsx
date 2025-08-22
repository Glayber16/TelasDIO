import React from 'react'
import { MdEmail, MdLock } from 'react-icons/md';

import { Button } from '../../components/Button'
import { Header } from '../../components/Header'
import { Container, Title, Collumn, EsqueciText, CriarText, Row, Wrapper, TitleLogin, SubTitleLogin } from './styles' 
import {Input} from '../../components/Input'
import { useNavigate } from 'react-router-dom'
const Login = () => {

    const navigate = useNavigate();

  const handleClickGo = () => {
    navigate('/feed')
  }
  return (
    <div>
      <Header/>
       <Container>
        <Collumn>
          <Title>            
          A plataforma para você aprender com experts, dominar as principais 
          tecnologias e entrar mais rápido nas empresas mais desejadas.
          </Title>      
        </Collumn>

        <Collumn>
          <Wrapper> 
            <TitleLogin>Faça seu cadastro</TitleLogin>
            <SubTitleLogin>Faça seu login e make the change._</SubTitleLogin>
            <form action="">
              <Input placeholder ="Email" leftIcon={<MdEmail />}/>
              <Input placeholder= "Password" leftIcon={<MdLock />}/>
              <Button title="Entrar" variant="secondary" onClick={handleClickGo}></Button>
            </form>
            <Row>
              <EsqueciText>Esqueci minha senha</EsqueciText>
              <CriarText href='/cadastro'>Criar conta</CriarText>
            </Row>
          </Wrapper>

        </Collumn>
       

        
       </Container>
    </div>
  )
}
export {Login}
 