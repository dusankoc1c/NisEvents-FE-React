import { use, useEffect, useEffectEvent, useState } from "react";

const SHARE_TEXT = "Podeli";

export const EventActions = ({ title, mapsUrl}) => {
    const [shareText, setShareText] = useState(SHARE_TEXT);
    let mapButton = null;

    useEffect(() => {
        let timerId = null;
        if(shareText !== SHARE_TEXT){
            timerId = setTimeout(() => {
                setShareText(SHARE_TEXT);
            }, 2000);
        }

        return() => {
            clearTimeout(timerId);
        };
    }, [shareText]);

      async function handleShare() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        // Na telefonu otvara sistemski prozor za deljenje (Viber, Instagram...)
        await navigator.share({ title: title, url: url });
      } else if (navigator.clipboard) {
        // Na računaru samo kopiramo link
        await navigator.clipboard.writeText(url);
        setShareText('Link kopiran!');
      } else {
        // clipboard ne postoji na http adresi koja nije localhost (npr. telefon na lokalnoj mreži)
        setShareText('Kopiraj adresu gore');
      }
    } catch (error) {
      // Ovde dolazimo i kad korisnik sam zatvori prozor za deljenje, pa ne prikazujemo grešku
    }
  }

  if (mapsUrl) {
    mapButton = (
      <a className="details-map-button" href={mapsUrl} target="_blank" rel="noopener noreferrer">
        Pogledaj na mapi
      </a>
    );
  }

  return (
    <div className="details-actions">
      {mapButton}
      <button type="button" className="details-share-button" onClick={handleShare}>
        {shareText}
      </button>
    </div>
  );
};
