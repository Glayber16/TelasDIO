import React from 'react'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { Header } from '../../components/Header'
import { Container, Collumn, Highligth, Title } from './styles'
import { UserCard } from '../../components/UserCard'
import user from '../../assets/user-pic.jpg'
const Feed = () => {
  return (
    <div>
        <Header autenticado={true}/>
        <Container>
            <Collumn flex={3}>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
            </Collumn>
            <Collumn flex={1}>
                <Highligth>SEGUE O LIDER!!!</Highligth>
                <UserCard nome="Glayber" image={user} percentual={35}/>
                <UserCard nome="Glayber" image={user} percentual={35}/>
                <UserCard nome="Glayber" image={user} percentual={35}/>
                <UserCard nome="Glayber" image={user} percentual={35}/>
                <UserCard nome="Glayber" image={user} percentual={35}/>
                <UserCard nome="Glayber" image={user} percentual={35}/>
                <UserCard nome="Glayber" image={user} percentual={35}/>
            </Collumn>
            
        </Container>
        
    </div>
  )
}

export  {Feed}