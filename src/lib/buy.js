export const BUY = 'abble:buy';

export const buy = () => window.dispatchEvent(new Event(BUY));

export const WATCHED = 'abble:watched';

export const watched = () => window.dispatchEvent(new Event(WATCHED));
