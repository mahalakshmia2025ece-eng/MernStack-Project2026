import React, { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const PlanetAI = ({ planet }) => {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const API = 'http://localhost:1100';

    const getAnswer = async (e) => {
        e.preventDefault();

        if (!question.trim()) return;

        setLoading(true);
        setAnswer('');
        setError('');

        try {
            const response = await axios.post(
                `${API}/chat/openrouter`,
                {
                    question: `
                    You are CosmoVerse AI, a helpful space science assistant.

                    The user is currently viewing the ${planet} page.
                    Answer the user's question specifically about ${planet}.
                    Give accurate, clear and educational explanations.
                    Use examples when helpful.

                    User Question: ${question}
                    `
                }
            );

            setAnswer(response.data.message);
            setQuestion('');
        } catch (err) {
            console.log(err);
            setError(
                err.response?.data?.message || 'Unable to get AI response'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#151126] border border-purple-500/30 rounded-xl p-5 space-y-4">

            <div>
                <h2 className="text-xl font-bold text-purple-300">
                    Ask About {planet} 🌌
                </h2>
                <br/>
                <p className="text-gray-400 text-sm mt-1">
                    Explore {planet} with your AI Space Assistant.
                </p>
                <br/>
            </div>

            <form onSubmit={getAnswer} className="space-y-3">

                <Textarea
                    placeholder={`Ask anything about ${planet}...`}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="min-h-24 bg-[#211b38] text-white"
                />
                <br/>
                <Button
                    variant='outline'
                    type="submit"
                    disabled={loading || !question.trim()}
                >
                    {loading ? 'Thinking...' : 'Ask AI ✨'}
                </Button>
                <br/>
            </form>

            {error && (
                <p className="text-red-400">{error}</p>
            )}
            <br/>
            {answer && (
                <div className="bg-[#211b38] rounded-lg p-4 text-gray-200">
                    <h3 className="text-lg font-semibold text-purple-300 mb-3">
                        AI Response
                    </h3>
                    <br/>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {answer}
                    </ReactMarkdown>
                </div>
            )}

        </div>
    );
};

export default PlanetAI;