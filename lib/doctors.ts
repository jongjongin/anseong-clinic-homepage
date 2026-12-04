import { doctorsSectionContent } from "@/components/home/content";

export const doctors = doctorsSectionContent.items.map((doctor) => ({
  ...doctor,
  slug: doctor.image.split("/").pop()!.replace(/\.[^.]+$/, ""),
}));
export function getDoctor(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug);
}
