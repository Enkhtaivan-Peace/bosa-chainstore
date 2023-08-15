import parse from "html-react-parser";

export function excrept(text:string, maxLength: number) :string {
  const truncatedText =  text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
  return truncatedText
}

export function convertString(text:string) {
  const string = JSON.stringify(text);
  return string;
}
export function renderParsedString(str:string) {
  if (typeof str === "string") {
    return parse(str);
  }
  return;
}

export function parseToken( token:string ) {
  try {
    return JSON.parse(atob(token.split(".")[1]))
  } catch(e) {
    return null
  }
}

export function isTokenEnded( token:string ) {
    if( !token ) return true
   
    const decodedToken = parseToken(token)
    
    if(decodedToken.exp * 1000 < Date.now() ) return true
    
    return false
}

export function  subStr( string:string, maxLength = 10) {
    if( string?.length < maxLength ) {
      return string
    }
    
    const halfString = string?.substr(0, maxLength) + "...";
    return halfString
}

export function validStr(longString:string, string:string) {
    if(longString === '') return false
    const isValid = longString.includes(string)
    return isValid
}