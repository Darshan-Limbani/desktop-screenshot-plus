/**
 * Options for desktop screenshot capture.
 */
interface ScreenshotOptions {
  /** If true, return image data as a Buffer instead of writing to a file. Default: false. */
  buffered?: boolean;
  /** Text to print on the screenshot before the timestamp. Default: ''. */
  caption?: string;
  /** Output file path (alternative to passing path as first argument). */
  output?: string;
  /** Capture all displays (multi-monitor). Default: false. */
  multi?: boolean;
  /** Print date/time on the screenshot. Default: true. */
  timestamp?: boolean;
  /** Resize to this width. Use with height or alone to keep aspect ratio. */
  width?: number;
  /** Resize to this height. Use with width or alone to keep aspect ratio. */
  height?: number;
  /** JPEG quality 0–100 (only applies when saving as .jpg/.jpeg). */
  quality?: number;
  /** Environment key/value pairs for the screenshot process. */
  env?: Record<string, string>;
}

/**
 * Takes a screenshot of the desktop using platform-specific tools
 * (nircmd on Windows, scrot on Linux, built-in on macOS).
 *
 * @param outputPath - File path to save the screenshot (e.g. "screenshot.png"). Required unless options.output is set.
 * @param options - Options for the screenshot (format, size, quality, etc.).
 * @param callback - Optional callback (error, result). If omitted, use the returned Promise.
 * @returns Promise that resolves with the output file path (string) or image Buffer when buffered. Rejects on error.
 *
 * @example
 * const screenshot = require('desktop-screenshot-plus');
 * screenshot('screenshot.png').then(path => console.log('Saved:', path));
 * screenshot('out.png', { buffered: true }).then(buffer => { });
 * screenshot('out.jpg', { width: 400, height: 300, quality: 80 });
 */
declare function screenshot(
  outputPath: string,
  options?: ScreenshotOptions,
  callback?: (error: Error | null, result: Buffer | string) => void
): Promise<Buffer | string>;

declare function screenshot(
  outputPath: string,
  callback?: (error: Error | null, result: Buffer | string) => void
): Promise<Buffer | string>;

declare function screenshot(
  options: ScreenshotOptions & { output: string },
  callback?: (error: Error | null, result: Buffer | string) => void
): Promise<Buffer | string>;

export = screenshot;
