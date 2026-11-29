import { redirect } from 'next/navigation';

export default function DashboardReviewsRedirect() {
  redirect('/products/reviews');
}
