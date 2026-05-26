
export interface Dimensions {
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface ScalingResult {
  scaleX: number;
  scaleY: number;
  clampedOffset: Point;
}

/**
 * Calculates Scale_X and Scale_Y based on the Magic Slider logic.
 * S is slider value [0, 1].
 */
export function calculateScales(
  image: Dimensions,
  frame: Dimensions,
  s: number
): { scaleX: number; scaleY: number; scaleCrop: number; scaleStretchX: number; scaleStretchY: number } {
  const scaleStretchX = frame.width / image.width;
  const scaleStretchY = frame.height / image.height;
  const scaleCrop = Math.max(scaleStretchX, scaleStretchY);

  const scaleX = s * scaleStretchX + (1 - s) * scaleCrop;
  const scaleY = s * scaleStretchY + (1 - s) * scaleCrop;

  return { scaleX, scaleY, scaleCrop, scaleStretchX, scaleStretchY };
}

/**
 * Ensures the image offset doesn't leave gaps in the frame.
 */
export function clampOffset(
  offset: Point,
  image: Dimensions,
  frame: Dimensions,
  scaleX: number,
  scaleY: number
): Point {
  const scaledWidth = image.width * scaleX;
  const scaledHeight = image.height * scaleY;

  // Max negative offset is how much the image overflows the frame
  const minX = Math.min(0, frame.width - scaledWidth);
  const minY = Math.min(0, frame.height - scaledHeight);

  return {
    x: Math.min(0, Math.max(minX, offset.x)),
    y: Math.min(0, Math.max(minY, offset.y)),
  };
}

export type AspectRatio = {
  label: string;
  value: number;
};

export const ASPECT_RATIOS: AspectRatio[] = [
  { label: '1:1', value: 1 },
  { label: '4:3', value: 4 / 3 },
  { label: '3:4', value: 3 / 4 },
  { label: '16:9', value: 16 / 9 },
  { label: '9:16', value: 9 / 16 },
];
