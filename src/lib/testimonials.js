export const TESTIMONIALS = [
  { name: 'Anirudh Mittal', handle: 'dhumchikdish', quote: 'ok i haven’t typed a prompt in like 4 days. just hold fn and yap at claude code 😭', url: '' },
  { name: 'Devasri Bali', handle: 'BaliDevasri', quote: 'the speed is actually unreal?? the words are there before i’m even done talking', url: '' },
  { name: 'navya choudhari', handle: 'nachoyaps', quote: 'caught myself reaching for fn to reply on whatsapp today. it’s over for my keyboard lol', url: '' },
  { name: 'Abhishrey Pant', handle: 'abhishreypant', quote: 'claude code asks me something → i hit allow in the notch → back to what i was doing. didn’t know i needed this so bad', url: '' },
  { name: 'Het Patel', handle: 'hetnothate', quote: 'it’s fast. like stupid fast. that’s the review', url: '' },
  { name: 'varun', handle: 'varunbln', quote: 'i used to cut my prompts short bc typing all the context is painful. now i just ramble for 2 mins and it all lands in the prompt. claude’s answers got so much better', url: '' },
  { name: 'basu mohin', handle: 'basuftw', quote: 'recorded a whole call and no bot joined 👀 dumped the transcript into claude for the follow ups after. clean', url: '' },
];

export const photo = (t) => `/people/${t.handle.toLowerCase()}.jpg`;
