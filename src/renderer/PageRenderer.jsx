import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";

export default function PageRenderer({
  page,
}) {
  return (
    <>
      {page.sections.map((section, index) => {
        switch (section.type) {
          case "hero":
            return (
              <Hero
                key={index}
                {...section}
              />
            );

          case "features":
            return (
              <Features
                key={index}
                {...section}
              />
            );

          default:
            return null;
        }
      })}
    </>
  );
}