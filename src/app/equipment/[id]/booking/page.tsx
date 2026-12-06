import { equipment } from "@/app/lib/equipment";
import BookingForm from "./BookingForm"; // <-- Changed from "@/app/components/BookingForm"

export const instant = false;

export function generateStaticParams() {
  return equipment.map((item) => ({
    id: String(item.id),
  }));
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const item = equipment.find(
    (equipment) => equipment.id === Number(id)
  );

  if (!item) {
    return (
      <div className="p-20 text-center">
        Equipment Not Found
      </div>
    );
  }

  return <BookingForm item={item} />;
}