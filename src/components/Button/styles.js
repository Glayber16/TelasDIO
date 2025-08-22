import styled, {css} from "styled-components";

export const ButtonContainer = styled.button `
    
    border-radius: 25px;
    position: relative;
    background: #565656;
    color: #FFF;

    cursor: pointer;
    text-align: center;
    font-family: "Open Sans";
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    padding: 2px 12px;
    min-width: 120px;
    width: 100%;

    ${({variant} ) => variant !== "primary" && css`
        min-width: 167px;
        height: 33px;
        background: #E4105D;

        &::after{
            content:"";
            position: absolute;
            border: 1px solid #E4105D
            top: -5px;
            left: -6px;
            width: calc(100% - 10px);
            height: calc(100% + 10px);
            border-radius: 27px;

        }
    `}

`