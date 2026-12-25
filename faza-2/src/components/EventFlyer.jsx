import {buildImageUrl} from '../api/api.js'

export const EventFlyer = ({ imageUrl, title}) => {
    const fullImageUrl = buildImageUrl(imageUrl);
    let content = null;

    if(fullImageUrl !== ''){
        content = (
      <>
        <img className="details-flyer-back" src={fullImageUrl} alt="" />
        <img className="details-flyer-image" src={fullImageUrl} alt={title} />
      </>
    );
  } else {
    content = <img className="details-flyer-empty" src="/img/gitara-01.png" alt="" />;
  }

  return <div className="details-flyer">{content}</div>;
};