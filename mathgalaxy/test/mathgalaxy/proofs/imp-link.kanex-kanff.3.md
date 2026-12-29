# 逐点公式 $\implies$ 全忠实时延拓回到自己
`imp-link.kanex-kanff` · 推出 · strong 边 · 根 `../`

`prop.kan-extension-exists` 有余极限时 Kan 延拓总存在 + `def.kan-extension` Kan 延拓 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.limit` 极限/余极限 + `def.final-initial` 终对象 / 始对象 + `def.comma-category` 逗号范畴 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 → `prop.kan-extension-fully-faithful` 沿全忠实函子的 Kan 延拓

**右延拓。** 由同一命题，$(p_*F)(p(X_0))$ 是沿 $p(X_0)\downarrow p$ 的极限。对任意对象 $(X,u:p(X_0)\to p(X))$，全忠实性给出唯一 $v:X_0\to X$ 满足 $p(v)=u$，即从 $(X_0,1_{p(X_0)})$ 出发的唯一箭头。因此后者为始对象。由锥的相容性，始对象处的投影决定整个锥。反过来任给一条从顶点到 $F(X_0)$ 的箭头，后接各 $F(v)$ 便给出锥。因此始对象处的投影是同构，它正是 $\varepsilon$ 在 $X_0$ 处的分量，故 $\varepsilon$ 是自然同构。

> 续见 proofs/imp-link.kanex-kanff.4.md
