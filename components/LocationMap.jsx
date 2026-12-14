import { MapPin } from "lucide-react";
import { company } from "@/lib/company";

export default function LocationMap() {
  const q = encodeURIComponent(company.mapQuery);

  return (
    <div className="relative overflow-hidden rounded-[18px] border border-[#dce6f2] bg-white shadow-[0_5px_20px_rgba(20,55,100,0.035)] m-4">
      <iframe
        title="Vaibhav International location"
        src={`https://www.google.com/maps?q=${q}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[560px] w-full border-0"
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${q}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-[#154f7b] shadow-lg ring-1 ring-[#dce6f2] transition hover:bg-[#154f7b] hover:text-white"
      >
        <MapPin className="h-4 w-4" aria-hidden="true" />
        Open in Google Maps
      </a>
    </div>
  );
}