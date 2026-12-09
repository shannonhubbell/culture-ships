// src/components/NameQuiz.jsx

import { useState } from 'preact/hooks';

const CHOICES = [
    { kind: 'ship', label: 'Culture Ship' },
    { kind: 'horse', label: 'Race Horse' },
];

export default function NameQuiz({ horses, ships, books }) {
    const bookTitles = new Map(books.map((book) => [book.id, book.data.title]));
    const allNames = [
        ...horses.map((entry) => ({ kind: 'horse', entry })),
        ...ships.map((entry) => ({ kind: 'ship', entry })),
    ];

    // The name is only picked after the player starts, so the server-rendered
    // markup and the first client render always match.
    const [phase, setPhase] = useState('start'); // 'start' | 'question' | 'result'
    const [current, setCurrent] = useState(null);
    const [guess, setGuess] = useState(null);
    const [score, setScore] = useState({ correct: 0, total: 0 });

    const pickName = () => {
        let next;
        do {
            next = allNames[Math.floor(Math.random() * allNames.length)];
        } while (allNames.length > 1 && next === current);
        setCurrent(next);
        setGuess(null);
        setPhase('question');
    };

    const answer = (kind) => {
        const isCorrect = kind === current.kind;
        setGuess(kind);
        setScore(({ correct, total }) => ({
            correct: correct + (isCorrect ? 1 : 0),
            total: total + 1,
        }));
        setPhase('result');
    };

    if (phase === 'start') {
        return (
            <section class="quiz quiz-start">
                <p>
                    I'll show you a name. Is it a <strong>racehorse</strong> or a ship in
                    Iain M. Banks' <strong>Culture</strong> series?
                </p>
                <button class="quiz-primary" onClick={pickName}>
                    Start
                </button>
            </section>
        );
    }

    const isCorrect = guess === current.kind;
    const answerLabel = CHOICES.find((c) => c.kind === current.kind).label;
    const appearsIn =
        current.kind === 'ship'
            ? current.entry.data.books.map((ref) => bookTitles.get(ref.id) ?? ref.id)
            : [];
    const detail =
        current.kind === 'horse' ? current.entry.data.description : current.entry.data.notes;

    return (
        <section class="quiz">
            <p class="quiz-score" aria-label="Score">
                Score: {score.correct} / {score.total}
            </p>
            <h2 class="quiz-name">{current.entry.data.name}</h2>

            {phase === 'question' && (
                <div class="quiz-choices">
                    {CHOICES.map(({ kind, label }) => (
                        <button key={kind} onClick={() => answer(kind)}>
                            {label}
                        </button>
                    ))}
                </div>
            )}

            <div class="quiz-feedback" role="status" aria-live="polite">
                {phase === 'result' && (
                    <>
                        <p class={isCorrect ? 'quiz-correct' : 'quiz-incorrect'}>
                            {isCorrect ? 'Correct!' : 'Incorrect.'} It's a {answerLabel}.
                        </p>
                        {appearsIn.length > 0 && (
                            <p class="quiz-detail">
                                Appears in: <em>{appearsIn.join(', ')}</em>
                            </p>
                        )}
                        {detail && <p class="quiz-detail">{detail}</p>}
                        <button class="quiz-primary" onClick={pickName}>
                            Try again
                        </button>
                    </>
                )}
            </div>
        </section>
    );
}
