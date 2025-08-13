import { Navbar1 } from "@/components/navbar/navbar";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <div className="flex flex-col gap-4">
        <Navbar1 />
        <div className="text-3xl text-center">Home Page Cafetaria</div>

        <div className="flex justify-center">
          <Button size="lg">Hapus Data</Button>
        </div>
      </div>
    </>
  );
}


