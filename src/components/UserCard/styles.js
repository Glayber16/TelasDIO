import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: row;
    margin-bottom: 20px;
`
export const UserPicture = styled.img`
    width: 50px;
    height: 50px;  
    border-radious: 25px;
    border: 3px solid #FFFFFF;
    margin-right: 12px;
`

export const NameText = styled.div`
    font-family: 'Open Sans', sans-serif;
    font-style: normal;
    font-weight: 700;
    font-size: 18px;
    line-height: 25px;
    color: #FFFFFF;
`

export const Progress = styled.div`
    width: 180px;
    height: 8px;
    background-color: #FFFFFF;
    border-radius: 4px;
    position: relative;

    &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: ${({ percentual }) => `${percentual}%`};
        height: 8px;
        background-color: #23DD7A;
        border-radius: 4px;
    }
`
