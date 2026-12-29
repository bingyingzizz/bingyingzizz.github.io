# 在每个广义元素集合上检验相等关系
`imp.kernel-pair-equivalence` · 推出 · strong 边 · 根 `../`

`def.kernel-pair` 态射的核对 + `def.effective-equivalence` 有效等价关系 → `prop.kernel-pair-equivalence` 核对是内部等价关系

固定任意对象 $T$。由 `def.kernel-pair` 的泛性质，映射

$$\operatorname{Hom}(T,R)\longrightarrow\operatorname{Hom}(T,X)^2,\qquad u\longmapsto(p_1u,p_2u)$$

为单射，其像恰为满足 $fa=fb$ 的 $a,b:T\to X$。此关系自反（$fa=fa$）、对称（$fa=fb$ 则 $fb=fa$）、传递（$fa=fb$ 且 $fb=fc$ 则 $fa=fc$）。按 `def.effective-equivalence` 中内部等价关系的逐广义元素定义，结论成立。
