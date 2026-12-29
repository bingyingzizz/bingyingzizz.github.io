# 排除共轭根相撞的参数
`imp.primitive-element-one-separable` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `def.separable-element` 可分代数元 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 → `prop.primitive-element-one-separable` 本原元的线性选取

对余下的 $t$，令 $\gamma=\alpha+t\beta$，$L=F(\gamma)$，并令 $r(X)=p(\gamma-tX)$。因 $t\ne0$，$r$ 是 $L[X]$ 中次数为 $\deg p$ 的非零多项式，且 $r(\beta)=p(\alpha)=0$。又 $q\in F[X]\subseteq L[X]$，$q(\beta)=0$。若 $x\in M$ 是 $q$ 与 $r$ 的公共根，则 $x=\beta_j$ 对某个 $j$ 成立，且 $\gamma-t\beta_j=\alpha_i$ 对某个 $i$ 成立，即 $\alpha+t\beta=\alpha_i+t\beta_j$。由 $t$ 的选法只能有 $\beta_j=\beta$。所以 $\beta$ 是 $q$ 与 $r$ 在 $M$ 中唯一的

> 续见 proofs/imp.primitive-element-one-separable.4.md
