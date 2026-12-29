# 嵌入实数域，用闭球紧性控制扩张次数
`imp.archimedean-local-field-classification` · 推出 · strong 边 · 根 `../`

`prop.compact-basic-operations` 紧性的基本操作 + `prop.archimedean-prime-field` Archimedes 绝对值在素域上的限制 + `prop.local-field-complete` 局部域的完备性 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `thm.binomial` 二项式定理 + `def.local-valued-field` 局部域 + `thm.riesz-ball-compact` 单位球紧 ⟺ 有限维 + `thm.finite-extension-characterization` 有限扩张的刻画 + `thm.fundamental-algebra` 代数基本定理 + `thm.norm-equiv-finite-dim` 有限维范数等价 + `def.norm` 范数 + `prop.prime-subfield` 域的特征与素域分类 → `thm.archimedean-local-field-classification` Archimedes 局部域的分类

$$|x+y|^M\le\sum_{j=0}^M\left(\binom Mj\|x\|^j\|y\|^{M-j}\right)^\theta\le (M+1)(\|x\|+\|y\|)^{M\theta},$$
最后一步用到：取 $\theta$ 次幂之前，各项非负，均不超过二项展开的总和。两边开 $M\theta$ 次方。对任意 $a>1$，二项式展开给出 

> 续见 proofs/imp.archimedean-local-field-classification.7.md
