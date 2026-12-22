import {PARTNERS} from '../data/siteConfig.js';

export const PartnersSection = () => {
    const firstSet  = [];
    const secondSet = [];

    for (let index = 0; index < PARTNERS.length; index++) {
        const partner = PARTNERS[index];
        firstSet.push(<img key={'first-' + index} src={partner.image} alt={partner.name} />);
        secondSet.push(<img key={'second-' + index} src={partner.image} alt="" />);
    }

    return (
        <section className="partners">
        <div className="partners-label">Naši partneri</div>
        <div className="partners-viewport">
            <div className="partners-track">
            <div className="partners-set">{firstSet}</div>
            <div className="partners-set" aria-hidden="true">{secondSet}</div>
            </div>
        </div>
        </section>
    );
};