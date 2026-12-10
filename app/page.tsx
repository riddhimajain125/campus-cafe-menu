// TODO Task 2: replace the <img> below with next/image (width 1200, height 600, priority).
// TODO Task 4: replace the CalorieTable import with a next/dynamic import that shows
// "Loading calorie table..." while it loads.
import MenuList from "./MenuList";
import { menuItems } from "./menu-data";
import Image from "next/image";
import dynamic from "next/dynamic";

const CalorieTable = dynamic(() => import("./CalorieTable"),{
  loading: () => <p>Loading calorie table...</p>
});

export default function HomePage() {
  return (
    <main>
      <Image src="/images/hero.jpg" alt="A table set for a campus lunch" width={1200} height={600} priority />
      <h1>Campus Cafe Menu</h1>
      <MenuList items={menuItems} loading={false} />
      <CalorieTable />
    </main>
  );
}
