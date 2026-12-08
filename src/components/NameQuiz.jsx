// src/components/NameQuiz.jsx

import { getCollection } from "astro:content";
import { useState } from 'preact/hooks';

const ships = await getCollection("ships");
const horses = await getCollection("horses");
const allNames = [...horses, ...ships];


export default function NameQuiz() {
    const [number] = useState(() => Math.floor(Math.random() * allNames.length));
     const randomName = () => allNames[(Math.floor(Math.random() * allNames.length))];

    const [name, setName] = useState(allNames[number]);
    return (
        <div>
            <h2>{name}</h2>
            <button onClick={() => setName(randomName())}>
                New Name
            </button>
        </div>
    );
}