# 以可表层检验单态射，以单支覆盖检验满态射
`imp.precanonical-mono-epi` · 推出 · strong 边 · 根 `../`

`def.precanonical-topology` 预标准拓扑 + `def.sheaf` 层 + `lem.yoneda` 米田引理 + `def.pretopos` 预拓扑斯 + `prop.precanonical-subcanonical` 预标准拓扑的次标准性 → `prop.precanonical-mono-epi` 单满在层化后不变

由 `prop.precanonical-subcanonical`，可表预层已是层，故待检验的是 $h_f:h_X\to h_Y$。由 `lem.yoneda`，从任一 $h_Z$ 出发测试 $h_f$ 就得到后复合 $f$。因此若 $h_f$ 单，则 $f$ 单。反过来若 $f$ 单，$h_f$ 的各分量都是单射，故它在层范畴中左可消。

若 $f$ 满，按 `def.precanonical-topology`，单支族 $\{f\}$ 覆盖 $Y$。对任意层 $H$，两支 $h_Y\to H$ 与 $h_f$ 复合后相同，意味着对应的两个 $H(Y)$ 中的截面限制到 $X$ 后相同。由层的分离性，两截面相同，故 $h_f$ 满。反之若 $h_f$ 满，给定 $a,b:Y\to Z$ 满足 $af=bf$，则 $h_a h_f=h_b h_f$，消去 $h_f$ 再用米田嵌入的忠实性得 $a=b$。

> 续见 proofs/imp.precanonical-mono-epi.2.md
