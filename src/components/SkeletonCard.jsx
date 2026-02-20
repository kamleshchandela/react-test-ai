import React from 'react';

const SkeletonCard = () => {
    return (
        <div className="skeleton-card">
            <div className="skeleton-image shimmer"></div>
            <div className="skeleton-text shimmer"></div>
            <div className="skeleton-text shimmer short"></div>
            <div className="skeleton-button shimmer"></div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .skeleton-card {
                    background: var(--card-bg);
                    border-radius: 16px;
                    padding: 1rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    height: 400px;
                    box-shadow: var(--shadow-sm);
                }
                .shimmer {
                    background: #f6f7f8;
                    background-image: linear-gradient(
                        to right,
                        #f6f7f8 0%,
                        #edeef1 20%,
                        #f6f7f8 40%,
                        #f6f7f8 100%
                    );
                    background-repeat: no-repeat;
                    background-size: 800px 100%;
                    animation: shimmer 1.5s infinite linear;
                }
                body.dark .shimmer {
                    background: #2d3748;
                    background-image: linear-gradient(
                        to right,
                        #2d3748 0%,
                        #4a5568 20%,
                        #2d3748 40%,
                        #2d3748 100%
                    );
                }
                @keyframes shimmer {
                    0% { background-position: -400px 0; }
                    100% { background-position: 400px 0; }
                }
                .skeleton-image { height: 200px; width: 100%; border-radius: 8px; }
                .skeleton-text { height: 20px; width: 100%; border-radius: 4px; }
                .skeleton-text.short { width: 60%; }
                .skeleton-button { height: 40px; width: 100%; border-radius: 8px; margin-top: auto; }
            `}} />
        </div>
    );
};

export default SkeletonCard;
