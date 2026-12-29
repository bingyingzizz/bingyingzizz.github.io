# 紧性使到有限离散集的连续映射经有限阶段分解
`imp.profinite-sets-spaces` · 推出 · strong 边 · 根 `../`

`def.pro-object` Pro-对象 + `def.profinite` 投射有限空间 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-fip` 紧性的有限交判据 + `thm.stone-profinite` Stone ⟺ 投射有限 + `thm.equivalence-criterion` 等价函子的判据 → `prop.profinite-sets-spaces` 投射有限集即投射有限空间

**全忠实。** 对目标 $E'=\varprojlim_jD_j$ 再取 $\varprojlim_j$，由极限的泛性质，
$$C(E,E')=\varprojlim_jC(E,D_j)=\varprojlim_j\varinjlim_{i\in I^{\mathrm{op}}}\operatorname{Hom}(E_i,D_j).$$
右端正是 `def.pro-object` 中的 Hom。这一对应由投影诱导，保持复合和恒等，所以上述构造是全忠实函子。

> 续见 proofs/imp.profinite-sets-spaces.7.md
