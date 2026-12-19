declare module 'react-devicons/*/*' {
  import type { ComponentType, SVGProps } from 'react';

  export interface DeviconSvgProps extends SVGProps<SVGSVGElement> {
    size?: number | string;
  }

  const Devicon: ComponentType<DeviconSvgProps>;
  export default Devicon;
}
