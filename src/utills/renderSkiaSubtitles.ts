import { Canvas, CanvasRenderingContext2D } from "skia-canvas";
import { ensureFont } from "./fontDownloader";

function getBackendAnimationStyle(animation: string, progress: number) {
  const clamp = (value: number, min = 0, max = 1) =>
    Math.min(max, Math.max(min, value));

  progress = clamp(progress);

  // Animate only during the first 30% of the word
  const introDuration = 0.3;

  let p = progress < introDuration ? progress / introDuration : 1;

  p = clamp(p);

  switch (animation) {
    case "none":
      return {
        scale: 1,
        opacity: 1,
      };

    case "karaoke":
      return {
        opacity: Math.min(progress * 2, 1),
        scale: 1 + progress * 0.05,
      };

    case "zoom": {
      return {
        scale: 0.5 + p * 0.5,
        opacity: p,
      };
    }

    case "fade":
      return {
        opacity: p,
      };

    case "pop": {
      const scale = 1.35 - 0.35 * p;

      return {
        scale,
      };
    }

    case "bounce": {
      const y = Math.sin(p * Math.PI) * 12;

      return {
        translateY: -y,
      };
    }

    case "slide-up":
      return {
        translateY: (1 - p) * 25,
        opacity: p,
      };

    case "slide-down":
      return {
        translateY: -(1 - p) * 25,
        opacity: p,
      };

    case "slide-left":
      return {
        translateX: (1 - p) * 35,
        opacity: p,
      };

    case "slide-right":
      return {
        translateX: -(1 - p) * 35,
        opacity: p,
      };

    case "rotate":
      return {
        rotation: (1 - p) * 18,
      };

    case "wave":
      return {
        translateY: Math.sin(p * Math.PI * 2) * 8,
      };

    case "shake":
      return {
        translateX: Math.sin(p * Math.PI * 8) * 5,
      };

    case "glow":
      return {
        glow: p,
      };

    case "flip":
      return {
        scaleY: 0.2 + p * 0.8,
      };

    default:
      return {};
  }
}

function getWordStyle(w: any, t: number, theme: any) {
  const sub = theme.subtitle;
  const tActive = theme.activeWord;
  const isActive = w.start <= t && w.end >= t;

  const style: any = {
    fontFamily: sub.fontFamily,
    fontSize: sub.fontSize,
    color: sub.color,
    bold: sub.bold,
    italic: sub.italic,
    underline: sub.underline,
    letterSpacing: sub.letterSpacing ?? 0,
    lineHeight: sub.lineHeight ?? 1.2,
    opacity: sub.opacity !== undefined ? sub.opacity : 1,
    outlineWidth: sub.outlineWidth ?? 0,
    outlineColor: sub.outlineColor || "transparent",
    shadowOffsetX: sub.shadowOffsetX ?? 0,
    shadowOffsetY: sub.shadowOffsetY ?? 0,
    shadowBlur: sub.shadowBlur ?? 0,
    shadowColor: sub.shadowColor || "transparent",
    backgroundColor: sub.backgroundColor || "transparent",
    backgroundPadding: sub.backgroundPadding ?? 10,
    backgroundBorderRadius: sub.backgroundBorderRadius ?? 4,
    animationStyle: {},
  };

  if (sub.animation === "flip") {
    style.animationStyle.scaleY = 0.5; // rotateX(60deg) equivalent in 2D
  }

  if (isActive && tActive.enabled !== false) {
    const duration = w.end - w.start;
    const progress =
      duration > 0 ? Math.min(1, Math.max(0, (t - w.start) / duration)) : 1;

    style.color = tActive.color || style.color;

    if (tActive.outlineWidth !== undefined) {
      style.outlineWidth = tActive.outlineWidth;
      style.outlineColor = tActive.outlineColor || style.outlineColor;
    }

    if (tActive.shadowColor) {
      style.shadowColor = tActive.shadowColor;
      style.shadowBlur = tActive.shadowBlur ?? style.shadowBlur;
      style.shadowOffsetX = tActive.shadowOffsetX ?? style.shadowOffsetX ?? 0;
      style.shadowOffsetY = tActive.shadowOffsetY ?? style.shadowOffsetY ?? 0;
    }

    if (tActive.background && tActive.background !== "#00000000") {
      style.backgroundColor = tActive.background;
      style.paddingLeft = tActive.paddingLeft ?? 12;
      style.paddingRight = tActive.paddingRight ?? 12;
      style.paddingTop = tActive.paddingTop ?? 2;
      style.paddingBottom = tActive.paddingBottom ?? 4;
      style.backgroundBorderRadius = tActive.borderRadius ?? 8;
    }

    const animStyle = getBackendAnimationStyle(sub.animation, progress);
    style.animationStyle = {
      ...style.animationStyle,
      ...animStyle,
    };

    if (tActive.scale !== undefined) {
      style.animationStyle.scale =
        (style.animationStyle.scale ?? 1) * tActive.scale;
    }

    if (tActive.rotation !== undefined) {
      style.animationStyle.rotation =
        (style.animationStyle.rotation ?? 0) + tActive.rotation;
    }
  }

  return style;
}

function drawTextWithSpacing(
  ctx: CanvasRenderingContext2D,
  text: string,
  startX: number,
  startY: number,
  letterSpacing: number,
  isStroke: boolean
) {
  if (letterSpacing === 0) {
    if (isStroke) {
      ctx.strokeText(text, startX, startY);
    } else {
      ctx.fillText(text, startX, startY);
    }
  } else {
    let currentX = startX;
    for (let i = 0; i < text.length; i++) {
      const char = text[i] as string;
      if (isStroke) {
        ctx.strokeText(char, currentX, startY);
      } else {
        ctx.fillText(char, currentX, startY);
      }
      currentX += ctx.measureText(char).width + letterSpacing;
    }
  }
}

function renderLine(
  ctx: CanvasRenderingContext2D,
  line: any,
  t: number,
  globalTheme: any,
  projectWidth: number,
  projectHeight: number
) {
  const theme = line.useCustomTheme && line.theme ? line.theme : globalTheme;
  const sub = theme.subtitle;

  const x = line.x !== undefined ? line.x : projectWidth / 2;
  const y =
    line.y !== undefined
      ? line.y
      : line.auto
      ? projectHeight - (sub.marginBottom ?? 80)
      : projectHeight - 700;

  const rotation =
    line.rotation !== undefined ? line.rotation : sub.rotation ?? 0;
  const scaleX = line.scaleX !== undefined ? line.scaleX : sub.scaleX ?? 1;
  const scaleY = line.scaleY !== undefined ? line.scaleY : sub.scaleY ?? 1;
  const width = line.width !== undefined ? line.width : "auto";

  let maxWidth = projectWidth - 80;
  if (width !== "auto" && typeof width === "number") {
    maxWidth = width;
  }

  interface WordLayout {
    word: any;
    text: string;
    x: number;
    y: number;
    width: number;
    height: number;
    boxWidth: number;
    boxHeight: number;
    padding: { left: number; right: number; top: number; bottom: number };
    style: any;
  }

  interface LineRow {
    words: WordLayout[];
    width: number;
    height: number;
  }

  const rows: LineRow[] = [];
  let currentLineWords: WordLayout[] = [];
  let currentX = 0;
  let maxRowHeight = 0;

  for (const w of line.words) {
    const style = getWordStyle(w, t, theme);
    const font = `${style.italic ? "italic " : ""}${style.bold ? "bold " : ""}${
      style.fontSize
    }px "${style.fontFamily}"`;

    ctx.font = font;

    const baseWidth = ctx.measureText(w.text).width;
    const letterSpacing = style.letterSpacing ?? 0;
    const textWidth =
      baseWidth + (w.text.length > 0 ? (w.text.length - 1) * letterSpacing : 0);
    const textHeight = style.fontSize;

    const padding = {
      left:
        style.paddingLeft !== undefined
          ? style.paddingLeft
          : style.backgroundPadding ?? 0,
      right:
        style.paddingRight !== undefined
          ? style.paddingRight
          : style.backgroundPadding ?? 0,
      top:
        style.paddingTop !== undefined
          ? style.paddingTop
          : style.backgroundPadding ?? 0,
      bottom:
        style.paddingBottom !== undefined
          ? style.paddingBottom
          : style.backgroundPadding ?? 0,
    };

    const boxWidth = textWidth + padding.left + padding.right;
    const boxHeight = textHeight + padding.top + padding.bottom;

    const wordGap = 4;
    if (currentLineWords.length > 0 && currentX + boxWidth > maxWidth) {
      rows.push({
        words: currentLineWords,
        width: currentX - wordGap,
        height: maxRowHeight,
      });
      currentLineWords = [];
      currentX = 0;
      maxRowHeight = 0;
    }

    currentLineWords.push({
      word: w,
      text: w.text,
      x: currentX,
      y: 0,
      width: textWidth,
      height: textHeight,
      boxWidth,
      boxHeight,
      padding,
      style,
    });

    currentX += boxWidth + wordGap;
    maxRowHeight = Math.max(maxRowHeight, boxHeight);
  }

  if (currentLineWords.length > 0) {
    rows.push({
      words: currentLineWords,
      width: currentX - 4,
      height: maxRowHeight,
    });
  }

  const containerWidth =
    width !== "auto" && typeof width === "number"
      ? width
      : Math.max(...rows.map((r) => r.width), 0);

  let currentY = 0;
  const lineHeightMultiplier = sub.lineHeight ?? 1.2;
  let lastRowHeight = 0;
  for (const row of rows) {
    for (const wl of row.words) {
      wl.y = currentY + (row.height - wl.boxHeight) / 2;
    }
    currentY += row.height * lineHeightMultiplier;
    lastRowHeight = row.height;
  }
  const containerHeight =
    currentY -
    (rows.length > 0 ? lastRowHeight * (lineHeightMultiplier - 1) : 0);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.scale(scaleX, scaleY);
  ctx.translate(-containerWidth / 2, -containerHeight / 2);

  for (const row of rows) {
    const rowXOffset = (containerWidth - row.width) / 2;
    for (const wl of row.words) {
      const absX = rowXOffset + wl.x;
      const absY = wl.y;

      ctx.save();

      ctx.globalAlpha = wl.style.opacity !== undefined ? wl.style.opacity : 1;

      const cx = absX + wl.boxWidth / 2;
      const cy = absY + wl.boxHeight / 2;

      ctx.translate(cx, cy);

      const anim = wl.style.animationStyle || {};

      if (anim.rotation !== undefined) {
        ctx.rotate((anim.rotation * Math.PI) / 180);
      }
      if (anim.scale !== undefined) {
        ctx.scale(anim.scale, anim.scale);
      }
      if (anim.scaleY !== undefined && anim.scale === undefined) {
        ctx.scale(1, anim.scaleY);
      }
      if (anim.translateX !== undefined || anim.translateY !== undefined) {
        ctx.translate(anim.translateX ?? 0, anim.translateY ?? 0);
      }

      ctx.translate(-wl.boxWidth / 2, -wl.boxHeight / 2);

      if (
        wl.style.backgroundColor &&
        wl.style.backgroundColor !== "#00000000"
      ) {
        ctx.fillStyle = wl.style.backgroundColor;
        ctx.beginPath();
        const r = wl.style.backgroundBorderRadius ?? 4;
        ctx.roundRect(0, 0, wl.boxWidth, wl.boxHeight, r);
        ctx.fill();
      }

      if (
        wl.style.shadowColor &&
        wl.style.shadowColor !== "transparent" &&
        wl.style.shadowBlur > 0
      ) {
        ctx.shadowColor = wl.style.shadowColor;
        ctx.shadowBlur = wl.style.shadowBlur;
        ctx.shadowOffsetX = wl.style.shadowOffsetX ?? 0;
        ctx.shadowOffsetY = wl.style.shadowOffsetY ?? 0;
      } else {
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
      }

      ctx.font = `${wl.style.italic ? "italic " : ""}${
        wl.style.bold ? "bold " : ""
      }${wl.style.fontSize}px "${wl.style.fontFamily}"`;
      ctx.textBaseline = "top";

      if (
        wl.style.outlineWidth > 0 &&
        wl.style.outlineColor !== "transparent"
      ) {
        ctx.strokeStyle = wl.style.outlineColor;
        ctx.lineWidth = wl.style.outlineWidth * 2;
        ctx.lineJoin = "round";
        drawTextWithSpacing(
          ctx,
          wl.text,
          wl.padding.left,
          wl.padding.top,
          wl.style.letterSpacing ?? 0,
          true
        );
      }

      ctx.fillStyle = wl.style.color;
      drawTextWithSpacing(
        ctx,
        wl.text,
        wl.padding.left,
        wl.padding.top,
        wl.style.letterSpacing ?? 0,
        false
      );

      if (wl.style.underline) {
        ctx.strokeStyle = wl.style.color;
        ctx.lineWidth = Math.max(1, wl.style.fontSize / 15);
        ctx.beginPath();
        const underlineY = wl.padding.top + wl.height + 2;
        ctx.moveTo(wl.padding.left, underlineY);
        ctx.lineTo(wl.padding.left + wl.width, underlineY);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  ctx.restore();
}

function hasRunningAnimation(
  activeLines: any[],
  t: number,
  subtitleTheme: any
) {
  const continuousAnimations = ["wave", "shake"];

  for (const line of activeLines) {
    const theme =
      line.useCustomTheme && line.theme ? line.theme : subtitleTheme;

    const animation = theme?.subtitle?.animation;

    // These always animate
    if (continuousAnimations.includes(animation)) {
      return true;
    }

    for (const word of line.words) {
      const isActive = word.start <= t && word.end >= t;

      if (!isActive) continue;

      const duration = word.end - word.start;

      if (duration <= 0) continue;

      const progress = (t - word.start) / duration;

      // First 30% = still animating
      if (progress < 0.3) {
        return true;
      }
    }
  }

  return false;
}

export async function generateSubtitlesToStream(
  stream: any,
  subtitles: any[],
  project: any,
  subtitleTheme: any
) {
  // const fps = project.fps || 30;
  const fps = 30;
  const duration = project.duration || 10;
  const width = project.width || 1920;
  const height = project.height || 1080;

  const fontsToLoad = new Set<string>();
  if (subtitleTheme?.subtitle?.fontFamily) {
    fontsToLoad.add(subtitleTheme.subtitle.fontFamily);
  }
  for (const line of subtitles) {
    const theme =
      line.useCustomTheme && line.theme ? line.theme : subtitleTheme;
    if (theme?.subtitle?.fontFamily) {
      fontsToLoad.add(theme.subtitle.fontFamily);
    }
  }
  for (const fontName of fontsToLoad) {
    await ensureFont(fontName);
  }

  const totalFrames = Math.ceil(duration * fps);
  const canvas = new Canvas(width, height);
  const ctx = canvas.getContext("2d");

  stream.on("error", (err: any) => {
    console.error("FFmpeg stdin stream error:", err);
  });

  let previousState = "";
  let previousPng: Buffer | null = null;

  for (let i = 0; i < totalFrames; i++) {
    const t = i / fps;

    const activeLines = subtitles.filter(
      (line: any) => line.start <= t && line.end >= t
    );

    const isAnimating = hasRunningAnimation(activeLines, t, subtitleTheme);

    // Build a state string for this frame
    const currentState = JSON.stringify(
      activeLines.map((line) => ({
        id: line.id,
        words: line.words.map((w: any) => ({
          active: w.start <= t && w.end >= t,
        })),
      }))
    );

    // Nothing changed -> reuse previous PNG
    if (!isAnimating && currentState === previousState && previousPng) {
      const canWrite = stream.write(previousPng);

      if (!canWrite) {
        await new Promise((resolve) => {
          stream.once("drain", resolve);
        });
      }

      continue;
    }

    previousState = currentState;

    ctx.clearRect(0, 0, width, height);

    for (const line of activeLines) {
      renderLine(ctx, line, t, subtitleTheme, width, height);
    }

    const pngBuffer = await canvas.toBuffer("png");

    previousPng = pngBuffer;

    const canWrite = stream.write(pngBuffer);

    if (!canWrite) {
      await new Promise((resolve) => {
        stream.once("drain", resolve);
      });
    }
  }

  stream.end();
}
