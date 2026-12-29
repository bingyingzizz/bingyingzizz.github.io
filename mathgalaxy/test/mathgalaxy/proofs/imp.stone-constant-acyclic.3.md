# 写成有限覆盖的逆极限
`imp.stone-constant-acyclic` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `def.cech-complex` Čech 复形 + `prop.discrete-iff-constant` 离散即常 + `prop.cech-section-vanishing` 带截面的覆盖上 Čech 零调 + `prop.cond-stone-cech-acyclic-criterion` Stone 覆盖的凝聚态零调判据 + `thm.stone-profinite` Stone ⟺ 投射有限 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 → `lem.stone-constant-acyclic` Stone 上常系数零调

等价于在目标极限中相等。因此各阶神经就是有限层神经的逆极限，仍为 Stone 空间。$A$ 离散；由 `prop.stone-clopen-refinement`，对所给连续函数可以选取使其在每块上为常值的有限闭开分割，紧性与逆极限拓扑使这些闭开块都来自某个有限层。即使神经投影不满，某固定有限层上来自后续层的像也由有限性最终稳定，并由紧性等于极限的像。因此局部常值函数由有限个柱集给出，可从该像延拓到整层（其余补零），在极限上相等的函数

> 续见 proofs/imp.stone-constant-acyclic.4.md
