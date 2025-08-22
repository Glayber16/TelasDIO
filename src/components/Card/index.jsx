import React from 'react'
import { CardContainer, Content, HasInfo, ImageBG, PostInfo, UserInfo, UserPicture,  } from './styles'
import { FiThumbsUp } from 'react-icons/fi'
import user from '../../assets/user-pic.jpg'
import card from '../../assets/card-pic.png'
const Card = () => {
  return (
    <CardContainer>
      <ImageBG src={card} alt='imagem de background do card'/>
      <Content>
        <UserInfo>
          <UserPicture src={user} alt='imagem do usuario'/>
          <div>
            <h4>Glayberson da Silva Pinheiro</h4>
            <p>Há 5 minutos</p>
          </div>
        </UserInfo>
        <PostInfo> 
          <h4>Projeto para curso de React</h4>
          <p>Projeto desenvolvido durante o curso de React do canal do youtube... <strong>Ver mais</strong></p>
        </PostInfo>
        <HasInfo>
          <h4>#React #JavaScript</h4>
          <p>
            <FiThumbsUp/> 10
          </p>
        </HasInfo>
      </Content>
    </CardContainer>
  )
}

export {Card}