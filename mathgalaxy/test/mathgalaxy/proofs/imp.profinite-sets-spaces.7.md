# 紧性使到有限离散集的连续映射经有限阶段分解
`imp.profinite-sets-spaces` · 推出 · strong 边 · 根 `../`

`def.pro-object` Pro-对象 + `def.profinite` 投射有限空间 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-fip` 紧性的有限交判据 + `thm.stone-profinite` Stone ⟺ 投射有限 + `thm.equivalence-criterion` 等价函子的判据 → `prop.profinite-sets-spaces` 投射有限集即投射有限空间

**等价。** 有向集的反序是余滤过范畴，所以投射有限空间按定义都同胚于某个 $E$。`thm.stone-profinite` 的证明还给每个投射有限空间指定了一个这样的表示，即由它的全部有限闭开划分组成的逆系统。由 `thm.equivalence-criterion`，用这些指定的表示就得到拟逆。
