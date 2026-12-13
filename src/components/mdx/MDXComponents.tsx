import Link from 'next/link';
import Image from 'next/image';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

export const MDXComponents = {
    h1: (props: React.ComponentProps<"h2">) => <h2 {...props} />,
    h2: (props: React.ComponentProps<"h3">) => <h3 {...props} />,
    h3: (props: React.ComponentProps<"h4">) => <h4 {...props} />,
    h4: (props: React.ComponentProps<"h5">) => <h5 {...props} />,
    a: ({ href = "#", children, ...rest }: React.ComponentProps<"a">) => (
        <Link href={href} {...rest} target={href.startsWith("#") ? undefined : "_blank"} rel="noreferrer">
            {children}
        </Link>
    ),
    img: (props: any) => (
        // Allow MDX native <img>; prefer next/image when width/height known
        // eslint-disable-next-line @next/next/no-img-element
        <img loading="lazy" alt="" {...props} />
    ),
    Image: (props: any) => <Image {...props} className="rounded-md " />,
    Video: ({ src, ...props }: React.ComponentProps<"video">) => (
        <video controls autoPlay muted {...props}>
            {src?.startsWith("https://res.cloudinary.com/") && src.endsWith(".mov") && (
                <source src={src.replace(/\.mov$/, ".mp4")} type="video/mp4" />
            )}
            <source src={src} />
        </video>
    ),
    Carousel: ({ imgUrls, ...props }: { imgUrls: string[] }) => (
        <Carousel className="max-w-full relative">
            <CarouselContent>
                {imgUrls.map((imgUrl, index) => (
                    <CarouselItem key={index}>
                        <div className="h-full flex justify-center items-center">
                            <Image
                                src={imgUrl}
                                width={1000}
                                height={1000}
                                className="max-w-full h-auto rounded-md transition-all duration-300"
                                alt={`Carousel image ${index + 1}`}
                            />
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    )
};

export type MDXComponentsType = typeof MDXComponents;
