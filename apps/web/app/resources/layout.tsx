import { Wrapper } from '@/app/components/wrapper'
import { PropsWithChildren } from 'react'

export default function ResourcesLayout({ children }: PropsWithChildren) {
   return (
      <Wrapper>
         {children}
      </Wrapper>
   )
}
