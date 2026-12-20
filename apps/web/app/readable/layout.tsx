import { Wrapper } from '@/app/components/wrapper'
import { PropsWithChildren } from 'react'

export default function LogicLayout({ children }: PropsWithChildren) {
   return (
      <Wrapper>
         {children}
      </Wrapper>
   )
}
