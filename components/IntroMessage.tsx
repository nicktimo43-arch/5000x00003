
import React from 'react';

const IntroMessage: React.FC = () => {
    return (
        <div className="bg-[#21262d] border border-[#30363d] p-4 rounded-lg mb-6 text-sm text-gray-400">
            <p className="font-semibold text-yellow-300">Heads up! (Timed Test)</p>
            <p>You have <strong>30 seconds</strong> to submit your decision for each question <em>after</em> you click the start button. The AI is usually accurate (about 80% correct), but it's not perfect. Trust your instincts!</p>
        </div>
    );
};

export default IntroMessage;
