import { Children } from "react";

export const EventInfoRow= ({icon, title, detail, children }) => {
    let detailBox = null;

    if(detail !== ''){
        detailBox = <div className="details-row-detail">{detail}</div>;
    }

    return (
    <div className="details-row">
      <span className="details-row-icon">
        <img src={icon} alt="" />
      </span>
      <div>
        <div className="details-row-title">
          {title} {children}
        </div>
        {detailBox}
      </div>
    </div>
  );
}