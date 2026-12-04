# FissionOpt — NuclearCraft Neoteric port

This fork is a single-configuration fission reactor optimizer for **Project Infinity 0.1**.

- Minecraft: 1.20.1
- NuclearCraft Neoteric: 1.2.36
- Reactor type: solid-fuel fission reactor
- Configuration source: the Project Infinity 0.1 instance's `config/NuclearCraft` files

## Running

Open `web/index.html` in a browser, or serve the `web` directory locally:

```sh
cd web
python -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

No Emscripten, WASM build, or other build step is required. The Neoteric simulator and optimizer are implemented in plain JavaScript.

The optimizer can download a JSON representation of the design and can copy a Minecraft `/give` command that creates a NuclearCraft Fission Reactor Plan item. Long commands need a command block or datapack function rather than normal chat.

## Burst mode

The **Maximize burst FE/t (heat-positive)** objective permits designs whose heat generation exceeds their cooling. It is intended for reactors controlled by CC: Tweaked or another external redstone control system. Burst mode balances high output during heat-up against enough cooling for repeatable shutdown cycles, rather than allowing zero-cooling one-shot designs.

For burst designs the result includes cold output, burst-average output, peak output, full-cycle average output, meltdown time, cooldown time, total energy per burst, and burst fuel usage. These are idealized estimates for a full-power heat-up from empty heat to the meltdown point; reactivity ramp-up/ramp-down is not modelled.

## GitHub Pages

The repository includes `.github/workflows/pages.yml`, which deploys the static `web/` directory to GitHub Pages. After pushing the workflow, enable Pages with **Settings → Pages → Build and deployment → Source → GitHub Actions**.

## Verification

Run the simulator regression tests with:

```sh
node test-neoteric.js
```

The original C++ sources remain in the repository for reference, but they implement the legacy pre-overhaul/overhaul reactor models and are not used by the Neoteric web optimizer.
