# 排除共轭根相撞的参数
`imp.primitive-element-one-separable` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `def.separable-element` 可分代数元 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 → `prop.primitive-element-one-separable` 本原元的线性选取

令 $E=F(\alpha,\beta)$。记 $p,q$ 分别为 $\alpha,\beta$ 在 $F$ 上的首一极小多项式。由 `thm.splitting-field-exists`，可取 $pq\in E[X]$ 在 $E$ 上的分裂域 $M$。记 $p$ 在 $M$ 中的互异根为 $\alpha_1,\ldots,\alpha_m$，$q$ 在 $M$ 中的互异根为 $\beta_1,\ldots,\beta_n$。对每一对 $(i,j)$，只要 $\beta_j\ne\beta$，方程 $\alpha+t\beta=\alpha_i+t\beta_j$ 在 $M$ 中恰有一个解 $t=(\alpha_i-\alpha)/(\beta-\beta_j)$，至多排除一个 $t\in F$。再排除 $t=0$，被

> 续见 proofs/imp.primitive-element-one-separable.2.md
