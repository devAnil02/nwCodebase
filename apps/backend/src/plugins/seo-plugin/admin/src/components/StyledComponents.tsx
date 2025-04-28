import styled from 'styled-components';

export const Textarea = styled.textarea`
  width: 100%;
  padding: 1rem;
  field-sizing: content;
  font-family: inherit;
  font-size: 1.4rem;
  border: 1px solid #eaeaef;
  resize: none;
  color: #32324d;
  height: auto;
  min-height: 150px;
  max-height: 700px;

  &:focus-within {
    border-radius: 4px;
    border-color: transparent;
  }
`;
