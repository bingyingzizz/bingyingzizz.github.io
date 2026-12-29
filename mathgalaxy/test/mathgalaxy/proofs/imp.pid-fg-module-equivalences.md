# 依次减弱条件，再用有限生成无挠模自由
`imp.pid-fg-module-equivalences` · 推出 · strong 边 · 根 `../`

`thm.pid-projective-free` PID 上投射即自由 + `prop.free-flat` 自由模平坦 + `prop.pid-torsionfree-flat` 主理想整环上的平坦判据 + `cor.pid-fg-torsionfree-free` 主理想整环上有限生成无挠模自由 + `thm.pid-fg-module-structure` PID 上有限生成模的结构 → `thm.pid-fg-module-equivalences` PID 上有限生成模的自由性判据

**1 蕴含 2。** 由 `thm.pid-projective-free`，自由模投射。

**2 蕴含 3。** 由 `prop.free-flat`，投射模平坦。

**3 蕴含 4。** 由 `prop.pid-torsionfree-flat`，平坦模无挠。

**4 蕴含 1。** 由 `cor.pid-fg-torsionfree-free`，有限生成无挠模有有限基。由 `thm.pid-fg-module-structure` 的唯一性，基数 $r$ 唯一。只有这一步需要有限生成。
