import styled from "styled-components";

export const Container = styled.div`
    width: 100%;
    max-width: 80%;
    margin: 0 auto;
    margin-top: 120px;

    display: flex;
    flex-direction: row;
    justify-content: space-between;    
    align-items: flex-start;
    
    `

export const Title = styled.h2`
    font-family: 'Open Sans', sans-serif;
    font-style: normal;
    font-weight: 700;
    font-size: 32px;
    width: 320px;
    margin-bottom: 20px;
    line-height: 40px;

    color: #FFFFFF;
`

export const Highligth = styled.h3`
    font-family: 'Open Sans', sans-serif;
    font-style: normal;
    font-weight: 700;
    font-size: 18px;
    
    margin-bottom: 25px;
    line-height: 25px;

    color: #FFFFFF70;
`

export const Collumn = styled.div`
    flex:${({flex}) => flex};
    padding-right: 30px;
`