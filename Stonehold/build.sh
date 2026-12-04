#!/bin/bash
# Rebuild stonehold.html from the parts in src/
cd "$(dirname "$0")"
cat src/head.html src/a0_art.js src/a1_chars.js src/a2_newchars.js src/a3_buildings.js src/a4_world.js src/a_data.js src/b_draw.js src/c_raid.js src/d_ui.js src/f_meta.js src/g_online.js src/h_fire.js src/i_app.js src/e_panel.js > stonehold.html
echo "Built stonehold.html"
