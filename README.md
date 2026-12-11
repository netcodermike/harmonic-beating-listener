# Harmonic Beating Listener

Hear and see the amplitude beating that arises when two nearby tones are combined.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/harmonic-beating-listener/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

The graph shows the normalized magnitude envelope of two sine tones. Adjust the second tone's level to hear and see shallower beats. The displayed beat rate is their absolute frequency difference when both are present. At large differences the plot zooms in to six cycles so the shape stays legible. The Web Audio demo plays three seconds when requested.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
