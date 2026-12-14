/* eslint-disable react-refresh/only-export-components */
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppRoutes } from './App';
import { ROUTE_SEO_LIST } from './data/seoRoutes';

export { ROUTE_SEO_LIST };

export function render(url: string): string {
    return renderToString(
        <MotionConfig reducedMotion="always">
            <MemoryRouter initialEntries={[url]}>
                <AppRoutes />
            </MemoryRouter>
        </MotionConfig>
    );
}
