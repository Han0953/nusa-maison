import type { CSSProperties } from 'react';

export type ImagePriorityMode = 'high' | 'default' | 'low-hidden' | 'eager';

export interface AppImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: ImagePriorityMode;
  className?: string;
  style?: CSSProperties;
  draggable?: boolean;
}

export function AppImage({
  src,
  alt,
  width,
  height,
  priority = 'default',
  className,
  style,
  draggable = false,
}: AppImageProps) {
  const loadingProp = priority === 'high' || priority === 'eager' ? undefined : 'lazy';
  const fetchPriorityProp =
    priority === 'high' ? 'high' : priority === 'low-hidden' ? 'low' : undefined;

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loadingProp}
      decoding="async"
      fetchPriority={fetchPriorityProp}
      draggable={draggable}
      className={className}
      style={{
        aspectRatio: `${width} / ${height}`,
        ...style,
      }}
    />
  );
}

export interface AppPictureProps {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  desktopWidth: number;
  desktopHeight: number;
  mobileWidth: number;
  mobileHeight: number;
  priority?: ImagePriorityMode;
  className?: string;
  imgClassName?: string;
}

export function AppPicture({
  desktopSrc,
  mobileSrc,
  alt,
  desktopWidth,
  desktopHeight,
  mobileWidth,
  mobileHeight,
  priority = 'default',
  className,
  imgClassName,
}: AppPictureProps) {
  const loadingProp = priority === 'high' || priority === 'eager' ? undefined : 'lazy';
  const fetchPriorityProp =
    priority === 'high' ? 'high' : priority === 'low-hidden' ? 'low' : undefined;

  return (
    <picture className={className}>
      <source
        media="(min-width: 768px)"
        srcSet={desktopSrc}
        width={desktopWidth}
        height={desktopHeight}
      />
      <img
        src={mobileSrc}
        alt={alt}
        width={mobileWidth}
        height={mobileHeight}
        loading={loadingProp}
        decoding="async"
        fetchPriority={fetchPriorityProp}
        className={imgClassName}
      />
    </picture>
  );
}
