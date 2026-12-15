import Svg, { G, Path } from 'react-native-svg';
import { type IconProps } from './CheckIcon';

export const DocIcon = ({ size = 24, color = 'currentColor' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 256 256">
    <G scale={5.12}>
      <Path
        fill={color}
        d="M7,2v46h36v-33.40625l-0.28125,-0.3125l-12,-12l-0.3125,-0.28125zM9,4h20v12h12v30h-32zM31,5.4375l8.5625,8.5625h-8.5625zM15,22v2h20v-2zM15,28v2h16v-2zM15,34v2h20v-2z"
      />
    </G>
  </Svg>
);
