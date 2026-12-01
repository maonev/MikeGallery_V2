import { Container } from "@/components/Container";
import Masonry from "@/components/ui/Masonry";
import { EXPERIENCES } from "@/data/experiences";
import { ExperienceDescription } from "@/features/experience-detail/ExperienceDescription";
import { useParams } from "react-router";

export const ExperiencesDetailPage = () => {
  const { slug } = useParams();

  const index = EXPERIENCES.findIndex((item) => item.slug === slug);
  const exp = EXPERIENCES[index];

  if (!exp) return null;

  return (
    <Container>
      <div className="flex flex-col gap-10 md:flex-row md:items-center lg:gap-16">
        <div className="flex flex-col gap-6 md:gap-10 md:w-3/4">
          <div className="flex items-center gap-3">
            <h1 className="text-white text-2xl font-medium md:text-3xl lg:text-4xl">
              {exp.company}
            </h1>
            {/* <img
              src={project.imageUrl}
              alt=""
              className="size-6 rounded-sm md:size-8"
            /> */}
          </div>
          <ExperienceDescription desc={exp.desc} />
        </div>
        <div className="relative flex items-center justify-center md:w-1/2">
          <img
            src="/img/mockup1.png"
            alt=""
            className="w-full max-w-xs lg:max-w-sm object-contain"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-black via-black/80 to-transparent" />
        </div>
      </div>
      
      <div className="my-10 flex flex-col items-center gap-6 md:gap-10 lg:gap-12">
        <h2 className="text-white text-3xl md:text-4xl lg:text-6xl">
          Documentation
        </h2>
        <Masonry
          items={exp.imageUrls}
          columnWidth={240}
          gap={10}
          radius={10}
          animateFrom="bottom"
          hoverEffect="lift"
          captions="none"
          lightbox
          draggable={false}
          columns={2}
          stagger={0.05}
          duration={0.6}
          bounce={0.36}
          blurToFocus
          focusOnHover
          parallax={0}
          revealOnScroll
        />
      </div>

      <div className="my-10 px-5 flex flex-col items-center gap-2">
        <h2 className="text-white text-3xl">Testimonials</h2>
        <p className="text-gray-300 text-[10px] text-center">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet sint
          eaque ipsa ab, distinctio iusto, officiis voluptates voluptate
          consequuntur iste corrupti, provident inventore deleniti soluta
          adipisci dolor sequi perferendis ad.
        </p>

        <div className="my-10 flex flex-col gap-6">
          {exp.testimonials.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={item.id}
                className={`flex flex-col overflow-hidden bg-[#181818] md:flex-row ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}>
                <div className="aspect-square w-full shrink-0 md:aspect-auto md:w-[42%]">
                  <img
                    src={item.photoUrl}
                    alt={item.name}
                    className="h-full w-full object-cover grayscale"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-8 md:p-10">
                  <div>
                    <h3 className="text-2xl font-bold leading-tight text-white md:text-3xl">
                      “{item.highlight}”
                    </h3>
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                      {item.quote}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Container>
  );
};
