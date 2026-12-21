import { PROFILE } from "../../data/profile";
import { AvatarWrapper, StyledAvatar } from "./styles";

export const AvatarProfiler = () => {
  return (
    <AvatarWrapper>
      <StyledAvatar
        size="9"
        src={PROFILE.avatar}
        alt={PROFILE.name}
        radius="full"
        fallback="T"
      />
    </AvatarWrapper>
  );
};
