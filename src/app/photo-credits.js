import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const credits = [
  [
    "Surat",
    "Aerial_view_of_Surat_,Adajan_Side.jpg",
    "Rahul Bhadane",
    "BY-SA 4.0",
    "by-sa/4.0",
  ],
  [
    "Ahmedabad",
    "Sabarmati_River_Front_-_Ahmedabad,_India.jpg",
    "Emmanuel DYAN",
    "BY 2.0",
    "by/2.0",
  ],
  [
    "Mumbai",
    "Mumbai_Skyline_from_Marine_drive.jpg",
    "Sirpurkar333",
    "BY-SA 4.0",
    "by-sa/4.0",
  ],
  ["Pune", "Shaniwar_Wada_Main_Gate_01.jpg", "Pravega", "CC0 1.0", "zero/1.0"],
  [
    "Bengaluru",
    "Vidhana_Soudha,_Bengaluru.jpg",
    "Quantumtunneling",
    "BY-SA 4.0",
    "by-sa/4.0",
  ],
  [
    "Hyderabad",
    "Charminar-Pride_of_Hyderabad.jpg",
    "Gopikrishna Narla",
    "BY-SA 3.0",
    "by-sa/3.0",
  ],
  [
    "New Delhi",
    "India_gate_New_Delhi.jpg",
    "Achintya Abhishek",
    "BY-SA 4.0",
    "by-sa/4.0",
  ],
  [
    "Jaipur",
    "Jaipur_-_Hawa_Mahal.jpg",
    "Brijesh Gosai",
    "BY-SA 4.0",
    "by-sa/4.0",
  ],
];

export function PhotoCredits() {
  return (
    <Accordion className="photo-credits">
      <AccordionItem value="city-photos">
        <AccordionTrigger>City photo credits</AccordionTrigger>
        <AccordionContent>
          <ul>
            {credits.map(([city, file, author, license, path]) => (
              <li key={city}>
                <a
                  href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`}
                >
                  {city} · {author}
                </a>
                {" · "}
                <a
                  href={`https://creativecommons.org/${path.startsWith("zero") ? "publicdomain" : "licenses"}/${path}/`}
                >
                  {license.startsWith("CC") ? license : `CC ${license}`}
                </a>
              </li>
            ))}
          </ul>
          <p>Photos are resized, converted to WebP and displayed with crops.</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
