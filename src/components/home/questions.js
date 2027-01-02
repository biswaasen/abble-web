import Faq from '@/components/ui/faq';

const ITEMS = [
  { q: 'when is it coming?', a: 'soon. people on the list get it first.' },
  { q: 'is it free?', a: 'joining the list is free. the price isn\u2019t decided yet, and you\u2019ll see it before you pay for anything.' },
  { q: 'which mac do i need?', a: 'one with apple silicon, on macos 26 or later.' },
  { q: 'where does it work?', a: 'claude code, and normal chats in the claude app for mac.' },
  {
    q: 'where do my chats go?',
    a: 'claude\u2019s answers, the last few messages and what you say with fn go to groq, the company that runs the ai. they don\u2019t pass through us. abble takes out the keys and passwords it recognises first, but it can miss one.',
    link: ['/privacy', 'more on the privacy page.'],
  },
  { q: 'can it get things wrong?', a: 'yes. it\u2019s ai too. for anything big, read claude\u2019s own words, they\u2019re right there.' },
  { q: 'i bought the first abble.', a: 'your key still works. write to biswa@abble.si for anything.' },
];

export default function Questions() {
  return (
    <section className="part">
      <div className="narrow">
        <h2 className="sh"><em>quick</em> questions</h2>
        <Faq items={ITEMS} />
      </div>
    </section>
  );
}
