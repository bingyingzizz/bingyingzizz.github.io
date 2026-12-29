# 逐点公式 $\implies$ 全忠实时延拓回到自己
`imp-link.kanex-kanff` · 推出 · strong 边 · 根 `../`

`prop.kan-extension-exists` 有余极限时 Kan 延拓总存在 + `def.kan-extension` Kan 延拓 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.limit` 极限/余极限 + `def.final-initial` 终对象 / 始对象 + `def.comma-category` 逗号范畴 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 → `prop.kan-extension-fully-faithful` 沿全忠实函子的 Kan 延拓

**左延拓。** 由 `prop.kan-extension-exists` 的逐点公式，$(p_!F)(p(X_0))$ 是沿 $p\downarrow p(X_0)$ 的余极限。对任意对象 $(X,u:p(X)\to p(X_0))$，全忠实性给出唯一 $v:X\to X_0$ 满足 $p(v)=u$，即到 $(X_0,1_{p(X_0)})$ 的唯一箭头。因此后者为终对象。由余锥的相容性，终对象处的腿决定整个余锥。反过来任给该处一条到顶点的箭头，沿各对象到终对象的唯一箭头预合成便给出余锥。因此终对象的像自身就是余极限，典范余锥在该处的腿是同构。由同一命题，这条腿正是 

> 续见 proofs/imp-link.kanex-kanff.2.md
