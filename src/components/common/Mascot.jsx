import mascotBodyWash from '../../assets/mascot/mascot-body-wash.webp';
import mascotShampoo from '../../assets/mascot/mascot-shampoo.webp';
import mascotBodyLotion from '../../assets/mascot/mascot-body-lotion.webp';

const POSES = {
  bath: mascotBodyWash,
  shampoo: mascotShampoo,
  lotion: mascotBodyLotion,
};

// Renders the exact original PlumpKin mascot illustrations without recolouring or distortion
export default function Mascot({
  pose = 'lotion',
  className = 'w-40 h-auto',
  label = 'PlumpKin pumpkin mascot',
}) {
  const src = POSES[pose] || POSES.lotion;

  return (
    <img
      src={src}
      alt={label}
      className={`object-contain select-none ${className}`}
    />
  );
}
