import { render, screen } from '@testing-library/react';
import Page from '@/app/page';

// Mock the Next.js Image component
jest.mock('next/image', () => ({
    __esModule: true,
    default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
        // eslint-disable-next-line @next/next/no-img-element
        return <img {...props} alt={props.alt || ''} />;
    },
}));

describe('Home Page', () => {
    it('renders without crashing', () => {
        render(<Page />);
        // The page should render without throwing
        expect(document.body).toBeInTheDocument();
    });

    it('contains Next.js branding elements', () => {
        render(<Page />);
        // Check for Next.js logo or related elements
        const images = screen.getAllByRole('img');
        expect(images.length).toBeGreaterThan(0);
    });

    it('renders main content area', () => {
        render(<Page />);
        // The main element should be present
        const mainElement = document.querySelector('main');
        expect(mainElement).toBeInTheDocument();
    });

    it('contains links', () => {
        render(<Page />);
        // Should have at least one link
        const links = screen.getAllByRole('link');
        expect(links.length).toBeGreaterThan(0);
    });
});
