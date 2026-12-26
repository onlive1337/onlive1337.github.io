/** Blurred artwork that fills an `.ambient-card` behind its content. */
export function AmbientImage({ src }: { src: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img key={src} src={src} alt="" aria-hidden="true" className="ambient-card-image" />
  );
}
