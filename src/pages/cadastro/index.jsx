import React from 'react'
import { MdEmail, MdLock, MdPerson } from 'react-icons/md';

import { Button } from '../../components/Button'
import { Header } from '../../components/Header'
import { Container, Title, Collumn, EsqueciText, CriarText, Row, Wrapper, TitleLogin, SubTitleLogin, LoginText } from './styles' 
import {Input} from '../../components/Input'
import { useNavigate } from 'react-router-dom'
const Cadastro = () => {

  const navigate = useNavigate();

  const handleClickGo = () => {
    navigate('/login')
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
            <TitleLogin>Comece agora grátis</TitleLogin>
            <SubTitleLogin>Crie sua conta e make the change._</SubTitleLogin>
            <form action="">
              <Input placeholder ="Nome Completo" leftIcon={<MdPerson/>}/>
              <Input placeholder ="Email" leftIcon={<MdEmail />}/>
              <Input placeholder= "Password" leftIcon={<MdLock />}/>
              <Button title="Criar minha conta" variant="secondary" onClick={handleClickGo}></Button>
            </form>
            <Collumn>
              <SubTitleLogin> Ao clicar em "criar minha conta grátis", declaro que aceito as Políticas de Privacidade e os Termos de Uso da DIO.</SubTitleLogin>
              <Row> 
                <SubTitleLogin>Já tenho conta.</SubTitleLogin>
                <LoginText href='/login'>Fazer login</LoginText>
              </Row>

            </Collumn>
          </Wrapper>

        </Collumn>
       

        
       </Container>
    </div>
  )
}
export {Cadastro}
 