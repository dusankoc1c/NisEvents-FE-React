import { CONTACT_TOPICS } from "../data/contactConfig.js";

export const TopicChips = ({ activeTopic, onChange}) => {
    const chips = [];

    for(let index = 0; index < CONTACT_TOPICS.length; index ++){
        const topic = CONTACT_TOPICS[index];
        let chipClass = 'topic-chip';
        let isActive = false;
        if(topic === activeTopic){
            isActive = true;
            chipClass = 'topic-chip topic-chip-active';
        }

        chips.push(
            <button
                key={topic}
                type="button"
                className={chipClass}
                aria-pressed={isActive}
                onClick={() => onChange(topic)}
            >
                {topic}
            </button>
        );
    }

    return (
    <fieldset className="topic-chips">
      <legend className="contact-label">O čemu pišeš?</legend>
      <div className="topic-chips-grid">{chips}</div>
    </fieldset>
  );
}