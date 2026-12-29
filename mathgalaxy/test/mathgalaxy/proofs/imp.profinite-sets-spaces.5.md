# 紧性使到有限离散集的连续映射经有限阶段分解
`imp.profinite-sets-spaces` · 推出 · strong 边 · 根 `../`

`def.pro-object` Pro-对象 + `def.profinite` 投射有限空间 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-fip` 紧性的有限交判据 + `thm.stone-profinite` Stone ⟺ 投射有限 + `thm.equivalence-criterion` 等价函子的判据 → `prop.profinite-sets-spaces` 投射有限集即投射有限空间

**到有限集的映射。** 设 $D$ 是有限离散空间，$g:E\to D$ 连续。各纤维紧且开，可用有限多个柱集覆盖，所以 $g$ 只依赖有限多个坐标。取这些坐标的共同锥 $i$，$g$ 就经 $\pi_i(E)$ 分解。再取上述 $k\to i$，便得到 $E_k\to\pi_i(E)\to D$。若两个有限阶段的映射在 $E$ 上一致，先移到共同阶段 $i$，它们在 $\pi_i(E)$ 上一致，再移到实现投影像的阶段 $k$，便处处一致。故
$$C(E,D)=\varinjlim_{i\in I^{\mathrm{op}}}\operatorname{Hom}(E_i,D).$$

> 续见 proofs/imp.profinite-sets-spaces.6.md
