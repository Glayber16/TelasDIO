import React from 'react'
import { Container, NameText, Progress, UserPicture } from './styles'
const UserCard = ({nome, image, percentual}) => {
  return (
    <Container>
        <UserPicture src={image} alt='imagem do usuario'/>
        <div>
            <NameText>{nome}</NameText>
            <Progress percentual={percentual} />
        </div>
    </Container>
  )
}

export {UserCard}