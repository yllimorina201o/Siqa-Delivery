import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center py-20">
      <Image
        src="/logo.png"
        alt="Siqa Delivery"
        width={120}
        height={120}
        className="mx-auto mb-6"
      />

      <h1 className="text-4xl font-bold text-primary">
        Welcome to Siqa Delivery
      </h1>

      <p className="mt-4 text-gray-600">
        Delivery from Germany to Kosovo, Albania and North Macedonia
      </p>
    </div>
  );
}
