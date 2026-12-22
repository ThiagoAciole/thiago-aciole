import { PROFILE } from "../data/profile";

export const downloadResume = () => {
  const link = document.createElement("a");
  link.href = `${PROFILE.resumeUrl}?download=1`;
  link.download = PROFILE.resumeFileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
};
