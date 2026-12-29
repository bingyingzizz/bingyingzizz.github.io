# 逐测试对象粘合原像，再取局部像
`imp.sheaf-mono-epi-iso` · 推出 · strong 边 · 根 `../`

`prop.sheaf-epi-criterion` 满态射的局部判据 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.site-properties` 层范畴的极限与余极限 + `def.mono` 单态射与满态射 → `prop.sheaf-mono-epi-iso` 层中单满即同构

**唯一性。** 设另有 $F \xrightarrow{e'} I' \xrightarrow{m'} G$，$e'$ 满、$m'$ 单。$e'$ 局部满，故 $m'$ 把 $I'$ 映入 $I$，得 $k : I' \to I$，它逐点单。又 $m k e' = m' e' = u = m e$，$m$ 单给出 $k e' = e$，而 $e$ 满，故 $k$ 满。由第 1 部分 $k$ 是同构；因 $m$ 单，满足 $m k = m'$ 的同构唯一。$\blacksquare$
