import Resume from '@/components/Resume';
import { pageMetadata } from '@/utils/metadata';

export const metadata = pageMetadata({
    title: "Bobur Xamidov - Resume",
    description: "Full Stack Developer Resume",
    path: '/resume',
});

export default function ResumePage() {
    return <Resume />;
}