import React from 'react'
import {Button} from '../Button'
import logo from '../../assets/logo-dio.svg'
import { BuscarInputContainer, Row, Column, Menu, MenuR, UserPic, Wrapper, Input, Container } from './styles'
import user from '../../assets/user-pic.jpg'
 const Header = ({autenticado}) => {
  return (
    <Wrapper>
        <Container>
            <Row>
                <img src={logo} alt="logo da dio" />
                {autenticado ?(<>
                    <BuscarInputContainer>
                        <Input placeholder='Buscar...'/>
                    </BuscarInputContainer>
                    <Menu>Live Code</Menu>
                    <Menu>Global</Menu>
                    </>
            ): null}
            </Row>
            <Row>
                 {autenticado ?(
                    <UserPic src={user} alt='foto de perfil'/>
                 
                ):(<>
                <MenuR href='#'>Home</MenuR>
                <Button title ="Entrar"></Button>
                <Button title ="Cadastrar"></Button>
                </>
            ) }
                
            </Row>
        </Container>
    </Wrapper>
  )
}
export{Header}