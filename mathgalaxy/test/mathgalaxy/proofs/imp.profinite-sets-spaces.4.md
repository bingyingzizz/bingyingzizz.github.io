# 紧性使到有限离散集的连续映射经有限阶段分解
`imp.profinite-sets-spaces` · 推出 · strong 边 · 根 `../`

`def.pro-object` Pro-对象 + `def.profinite` 投射有限空间 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-fip` 紧性的有限交判据 + `thm.stone-profinite` Stone ⟺ 投射有限 + `thm.equivalence-criterion` 等价函子的判据 → `prop.profinite-sets-spaces` 投射有限集即投射有限空间

设各 $E_j$ 非空，$x\in E_i\setminus\pi_i(E)$。在乘积中，各箭头的相容条件与条件「第 $i$ 坐标为 $x$」定义的闭集没有公共点，由 `prop.compact-fip`，其中有限多个条件已经矛盾。由 `prop.filtered-finite-cocones`，对这些条件涉及的有限图取锥，锥顶为 $k$。若 $E_k$ 中有元素映到 $x$，把它送到有限图的各坐标，其余坐标任取，就满足这有限多个条件，矛盾。所以 $E_k\to E_i$ 的像不含 $x$。对有限多个这样的 $x$ 所得的锥再取共同锥即可。

> 续见 proofs/imp.profinite-sets-spaces.5.md
