import Hero             from "@/components/Hero";
import IdentitySection  from "@/components/IdentitySection";
import DishesSection    from "@/components/DishesSection";
import ValuesSection    from "@/components/ValuesSection";
import LocationsSection from "@/components/LocationsSection";
import OrderCTA         from "@/components/OrderCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <IdentitySection />
      <DishesSection />
      <ValuesSection />
      <LocationsSection />
      <OrderCTA />
    </main>
  );
}
