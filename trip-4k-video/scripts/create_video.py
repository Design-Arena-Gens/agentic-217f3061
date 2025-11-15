import math
import os
from pathlib import Path

import cv2  # type: ignore
import numpy as np


def get_output_path() -> Path:
    project_root = Path(__file__).resolve().parents[1]
    return project_root / "public" / "media" / "trip-highlights.mp4"


def get_poster_path() -> Path:
    project_root = Path(__file__).resolve().parents[1]
    return project_root / "public" / "poster" / "santorini-frame.jpg"


def render_frame(
    frame_idx: int,
    total_frames: int,
    width: int,
    height: int,
    base_gradient: np.ndarray,
    x_coords: np.ndarray,
) -> np.ndarray:
    progress = frame_idx / total_frames
    angle = progress * 2 * math.pi

    sweep = 0.25 + 0.75 * np.sin(3 * (x_coords * math.pi + angle)) ** 2
    frame = (base_gradient * sweep * 255).astype(np.uint8)

    horizon_height = int(height * (0.35 + 0.05 * math.sin(angle)))
    cv2.rectangle(frame, (0, horizon_height), (width, height), (15, 60, 120), thickness=-1)
    cv2.GaussianBlur(frame, (0, 0), sigmaX=6, dst=frame)

    sun_radius = int(200 + 20 * math.sin(angle * 1.5))
    sun_center = (int(width * 0.25 + 150 * math.sin(angle)), horizon_height - int(sun_radius * 0.6))
    cv2.circle(frame, sun_center, sun_radius, (255, 230, 180), thickness=-1)
    cv2.GaussianBlur(frame, (0, 0), sigmaX=12, dst=frame)

    overlay_text(frame, frame_idx, total_frames, width, height)
    return frame


def overlay_text(frame: np.ndarray, frame_idx: int, total_frames: int, width: int, height: int) -> None:
    itinerary = [
        ("Day 1", "Arrival in Santorini • Sunset over Oia"),
        ("Day 2", "Catamaran cruise • Hidden coves"),
        ("Day 3", "Local cuisine tour • Night market strolls"),
        ("Day 4", "Hiking the caldera rim • Cliffside picnic"),
        ("Day 5", "Farewell brunch • Aegean farewell"),
    ]
    segment_length = total_frames // len(itinerary)
    segment_idx = min(frame_idx // segment_length, len(itinerary) - 1)

    label, details = itinerary[segment_idx]
    progress = (frame_idx % segment_length) / max(segment_length - 1, 1)

    font = cv2.FONT_HERSHEY_COMPLEX
    color_title = (255, 255, 255)
    color_body = (240, 240, 240)

    alpha = 0.1 + 0.9 * math.sin(progress * math.pi)
    cv2.rectangle(
        frame,
        (int(width * 0.52), int(height * 0.15)),
        (int(width * 0.92), int(height * 0.47)),
        (15, 25, 45),
        thickness=-1,
    )
    overlay = frame.copy()
    cv2.addWeighted(overlay, alpha, frame, 1 - alpha, 0, dst=frame)

    base_x = int(width * 0.55)
    base_y = int(height * 0.23)
    cv2.putText(frame, "Santorini Escape", (base_x, base_y), font, 1.7, color_title, thickness=3, lineType=cv2.LINE_AA)
    cv2.putText(
        frame, label, (base_x, base_y + int(height * 0.08)), font, 1.3, color_title, thickness=2, lineType=cv2.LINE_AA
    )
    text_ops = cv2.getTextSize(details, font, 0.85, 2)
    if text_ops:
        text_size, _ = text_ops
        wrapped = wrap_text(details, max_chars=38)
        for idx, line in enumerate(wrapped):
            cv2.putText(
                frame,
                line,
                (base_x, base_y + int(height * 0.15) + idx * (text_size[1] + 20)),
                font,
                0.9,
                color_body,
                thickness=2,
                lineType=cv2.LINE_AA,
            )

    # Add progress bar along bottom.
    bar_y = int(height * 0.9)
    cv2.rectangle(frame, (int(width * 0.55), bar_y), (int(width * 0.9), bar_y + 12), (60, 90, 160), thickness=-1)
    cv2.rectangle(
        frame,
        (int(width * 0.55), bar_y),
        (int(width * (0.55 + 0.35 * progress)), bar_y + 12),
        (255, 255, 255),
        thickness=-1,
    )

    cv2.putText(
        frame,
        "Your personal 4K travel reel",
        (int(width * 0.55), bar_y - 40),
        font,
        0.8,
        (220, 220, 230),
        thickness=2,
        lineType=cv2.LINE_AA,
    )


def wrap_text(text: str, max_chars: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current: list[str] = []
    for word in words:
        if sum(len(part) for part in current) + len(current) + len(word) > max_chars:
            lines.append(" ".join(current))
            current = [word]
        else:
            current.append(word)
    if current:
        lines.append(" ".join(current))
    return lines


def main() -> None:
    width, height = 3840, 2160
    fps = 24
    duration_seconds = 5
    total_frames = fps * duration_seconds

    output_path = get_output_path()
    output_path.parent.mkdir(parents=True, exist_ok=True)
    poster_path = get_poster_path()
    poster_path.parent.mkdir(parents=True, exist_ok=True)

    y_coords = np.linspace(0, 1, height, dtype=np.float32).reshape(height, 1, 1)
    x_coords = np.linspace(0, 1, width, dtype=np.float32).reshape(1, width, 1)
    gradient_top = np.array([255, 180, 120], dtype=np.float32) / 255.0
    gradient_bottom = np.array([20, 90, 160], dtype=np.float32) / 255.0
    base_gradient = gradient_top * (1 - y_coords) + gradient_bottom * y_coords

    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    writer = cv2.VideoWriter(str(output_path), fourcc, fps, (width, height))
    if not writer.isOpened():
        raise RuntimeError("Failed to open video writer.")

    for frame_idx in range(total_frames):
        frame = render_frame(frame_idx, total_frames, width, height, base_gradient, x_coords)
        writer.write(frame)
        if frame_idx % fps == 0:
            print(f"Rendered frame {frame_idx}/{total_frames}")
        if frame_idx == 0:
            cv2.imwrite(str(poster_path), frame)

    writer.release()
    print(f"Generated {output_path} ({duration_seconds}s @ {width}x{height})")


if __name__ == "__main__":
    main()
