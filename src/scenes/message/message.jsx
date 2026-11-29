
import { useEffect, useRef, useState } from "react";
import "./message.css";

const MUSIC_DELAY = 18 * 1000;
const SONG_DURATION = 63 * 1000;
const FADE_DURATION = 3000;

export default function Message() {
  const [visible, setVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [showEnding, setShowEnding] = useState(false);

  const audioRef = useRef(null);

  useEffect(() => {
    let musicTimer;
    let songTimer;
    let endingTimer;
    let fadeInInterval;
    let fadeOutInterval;

    // Fade in the personal message.
    const showTimer = setTimeout(() => {
      setVisible(true);
    }, 100);

    // Start Sweet Nothing after 18 seconds.
    musicTimer = setTimeout(() => {
      const audio = new Audio(
        "/audio%20assets/sweet%20nothing.mp3"
      );

      audio.volume = 0;
      audioRef.current = audio;

      audio.play()
        .then(() => {
          let volume = 0;

          // Fade music in.
          fadeInInterval = setInterval(() => {
            volume = Math.min(volume + 0.02, 0.45);
            audio.volume = volume;

            if (volume >= 0.45) {
              clearInterval(fadeInInterval);
            }
          }, 100);

          // Let the song play for 63 seconds.
          songTimer = setTimeout(() => {
            clearInterval(fadeInInterval);

            const startingVolume = audio.volume;
            const startTime = Date.now();

            // Fade music out over 3 seconds.
            fadeOutInterval = setInterval(() => {
              const progress = Math.min(
                (Date.now() - startTime) / FADE_DURATION,
                1
              );

              audio.volume = startingVolume * (1 - progress);

              if (progress >= 1) {
                clearInterval(fadeOutInterval);

                audio.pause();
                audio.currentTime = 0;

                // Now fade out the personal message.
                setFadingOut(true);

                endingTimer = setTimeout(() => {
                  setShowEnding(true);
                }, FADE_DURATION);
              }
            }, 50);
          }, SONG_DURATION);
        })
        .catch((error) => {
          console.error("Sweet Nothing playback failed:", error);
        });
    }, MUSIC_DELAY);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(musicTimer);
      clearTimeout(songTimer);
      clearTimeout(endingTimer);

      clearInterval(fadeInInterval);
      clearInterval(fadeOutInterval);

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <main className="message-scene">

      {!showEnding && (
        <div
          className={`message-content ${
            visible ? "message-visible" : ""
          } ${fadingOut ? "message-fading-out" : ""}`}
        >
          <p>Hey sweetiee,</p>

          <p>Happpiestt birrthdaayyyy!!! &lt;3</p>

          <p>
            So firstly, I hopee you find happiness and pleasure
            in all the little things that life gives youu, and
            that you're never too hard on yourself.
          </p>

          <p>
            One more thing I wanted to sayy. Since we
            did'nt really got along through the years, there were a lot of things
            i could've done differently as a friend but i guess it's okayy.
          </p>

          <p>
            But still even after all this time, i think got another
            chance to be your friend and got to know you better.
          </p>

          <p>
            So yeah, this is me just trying to make up a little
            for that time, in whatever little way I could.
          </p>

          <p>
            This little thing is a piece of me, made just for you.
            I hopee you liked my little effort to make you happy
            and smilee. ♡
          </p>
        </div>
      )}

      {showEnding && (
        <div className="cinematic-ending">
          <div className="ending-sunflower">🌻</div>
          <h1>And so, the story goes on...</h1>
          <p>♡</p>
        </div>
      )}

    </main>
  );
}
