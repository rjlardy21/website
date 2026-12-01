import React from 'react';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope';
import { faDownload } from '@fortawesome/free-solid-svg-icons/faDownload';
import { faWeight } from '@fortawesome/free-solid-svg-icons/faWeight';
import { faUtensils } from '@fortawesome/free-solid-svg-icons/faUtensils';
import { faUtensilSpoon } from '@fortawesome/free-solid-svg-icons/faUtensilSpoon';
import { faUserTie } from '@fortawesome/free-solid-svg-icons/faUserTie';
import { faSyncAlt } from '@fortawesome/free-solid-svg-icons/faSyncAlt';
import { faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons/faExternalLinkAlt';
import { faUserFriends } from '@fortawesome/free-solid-svg-icons/faUserFriends';
import { faUser } from '@fortawesome/free-solid-svg-icons/faUser';
import { faTimes } from '@fortawesome/free-solid-svg-icons/faTimes';
import { faProjectDiagram } from '@fortawesome/free-solid-svg-icons/faProjectDiagram';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';
import { faPause } from '@fortawesome/free-solid-svg-icons/faPause';
import { faMusic } from '@fortawesome/free-solid-svg-icons/faMusic';
import { faHome } from '@fortawesome/free-solid-svg-icons/faHome';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons/faGraduationCap';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons/faBriefcase';
import { faBreadSlice } from '@fortawesome/free-solid-svg-icons/faBreadSlice';
import { faBars } from '@fortawesome/free-solid-svg-icons/faBars';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn';
import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram';
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub';
import { faSpotify } from '@fortawesome/free-brands-svg-icons/faSpotify';

// Only the icons the site uses are bundled, drawn inline, so there is no icon
// font or third-party script to download. Pass the same class strings as
// before (for example "fas fa-home") and existing styles keep working.
const ICONS = {
    'envelope': faEnvelope,
    'download': faDownload,
    'weight': faWeight,
    'utensils': faUtensils,
    'utensil-spoon': faUtensilSpoon,
    'user-tie': faUserTie,
    'sync-alt': faSyncAlt,
    'external-link-alt': faExternalLinkAlt,
    'user-friends': faUserFriends,
    'user': faUser,
    'times': faTimes,
    'project-diagram': faProjectDiagram,
    'play': faPlay,
    'pause': faPause,
    'music': faMusic,
    'home': faHome,
    'graduation-cap': faGraduationCap,
    'briefcase': faBriefcase,
    'bread-slice': faBreadSlice,
    'bars': faBars,
    'arrow-right': faArrowRight,
    'linkedin-in': faLinkedinIn,
    'instagram': faInstagram,
    'github': faGithub,
    'spotify': faSpotify,
};

function Icon({ name }) {
    const key = String(name).split(' ').pop().replace(/^fa-/, '');
    const def = ICONS[key];
    if (!def) {
        return <i className={name} aria-hidden="true"></i>;
    }
    const [width, height, , , path] = def.icon;
    return (
        <i className={name} aria-hidden="true">
            <svg
                viewBox={`0 0 ${width} ${height}`}
                width={`${(width / height).toFixed(3)}em`}
                height="1em"
                fill="currentColor"
                focusable="false"
            >
                <path d={path} />
            </svg>
        </i>
    );
}

export default Icon;
