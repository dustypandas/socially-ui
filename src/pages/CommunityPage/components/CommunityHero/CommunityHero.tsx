import './community-hero.css';

type CommunityHeroProps = {
  imageUrl: string;
  name: string;
};

export function CommunityHero({ imageUrl, name }: CommunityHeroProps) {
  return (
    <div className="community-hero">
      <img className="community-hero__image" src={imageUrl} alt="" />
      <span className="community-hero__sr-title">{name}</span>
    </div>
  );
}
