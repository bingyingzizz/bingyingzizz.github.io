# 排除共轭根相撞的参数
`imp.primitive-element-one-separable` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `def.separable-element` 可分代数元 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 → `prop.primitive-element-one-separable` 本原元的线性选取

因子至多出现一次。$d$ 次数为正，而唯一可能的根是 $\beta$，故 $d=X-\beta$。由 $d\in L[X]$ 比较常数项得 $\beta\in L$，进而 $\alpha=\gamma-t\beta\in L$。所以 $E=F(\alpha,\beta)\subseteq L\subseteq E$，即 $L=E$。∎

> 设 $F$ 是无限域，$\alpha,\beta$ 是同一扩域中在 $F$ 上代数的元素，且 $\beta$ 在 $F$ 上可分。除有限多个 $t\in F$ 外都有 $F(\alpha,\beta)=F(\alpha+t\beta)$。
