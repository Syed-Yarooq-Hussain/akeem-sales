import type {ReactNode} from 'react';
export function Eyebrow({children}:{children:ReactNode}){return <p className="eyebrow">{children}</p>}
export function Title({text,primary=false}:{text:string[],primary?:boolean}){const Tag=primary?'h1':'h2';return <Tag className="section-title">{text[0]}<br/><em>{text[1]}</em></Tag>}
