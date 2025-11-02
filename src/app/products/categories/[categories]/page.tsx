import HeadphonesLayout from '../../layouts/HeadphonesLayout';
import SpeakersLayout from '../../layouts/SpeakersLayout';
import EarphonesLayout from '../../layouts/EarphonesLayout';
import { notFound } from 'next/navigation';

export default async function CategoryPage({ params }: { params: Promise<{ categories: string }> }) {
  const { categories } = await params;
  const categoryLower = categories?.toLowerCase();

  switch (categoryLower) {
    case 'headphones':
     return <HeadphonesLayout />;
    case 'speakers':
      return <SpeakersLayout />;
    case 'earphones':
      return <EarphonesLayout />;
    default:
      return notFound();
  }
}
