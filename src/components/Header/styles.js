import styled from "styled-components";

export const Container = styled.div`
    width: 100%;
    max-width: 80%;
    height: 47px;
    margin: 0 auto;
    display: flex; 
    align-items: center;
    justify-content: space-between;
`

export const Row = styled.div`
    display: flex;  
    flex-direction: row;
    align-items: center;
`
export const Column = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`

export const Wrapper = styled.div`
    background-color: #151515;
    width: 100%;
    height: 47px;
    display: flex;
    justify-content: center;
    align-items: center;
`

export const BuscarInputContainer = styled.div`
    width: 175px;
    height: 27px;
    background-color: #2D2D37;
    border-radius: 8px;
    padding: 2px 5px;
    margin: 0px 12px;
    display: flex;
    align-items: center;
 
`

export const Input = styled.input`

    background-color: transparent;
    flex: 1;
    border: none;
    color: #FFF;
`

export const Menu = styled.a`
    color: #FFF;
    font-family: "Open Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 25px;
    text-decoration: none;
    margin-right: 12px;
`
export const MenuR = styled.a`
    color: #FFF;
    font-family: "Open Sans";
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 25px;
    text-decoration: none;
    margin-right: 12px;
`
export const UserPic = styled.img`
    width: 32px;
    height: 32px;
    border-radius: 22px;
    border: 2px solid #FFFFFF;
`

