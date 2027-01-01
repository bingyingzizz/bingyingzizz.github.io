# 比较两侧相关的左不变向量场
`imp.lieg-homdiff` · 推出 · strong 边 · 根 `../`

`def.left-invariant-field` 左不变向量场 + `prop.left-invariant-fields` 左不变场的求值与括号 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.related-vector-fields` 相关向量场的括号 + `def.lie-algebra-of-group` Lie 群的 Lie 代数 → `prop.lie-group-hom-differential` Lie 群同态的微分

所以 $X$ 与 $X_1$ 是 $\varphi$ 相关的。再取 $w\in T_eG$，令 $w_1=\mathrm d\varphi_e(w)$，相应的场 $Y=\tilde w$ 与 $Y_1=\widetilde{w_1}$ 也是 $\varphi$ 相关的。由 `prop.related-vector-fields`，$[X,Y]$ 与 $[X_1,Y_1]$ 是 $\varphi$ 相关的，在单位元处取值得

$$\mathrm d\varphi_e\bigl([X,Y]_e\bigr)=[X_1,Y_1]_e.$$

由 `def.lie-algebra-of-group` 中括号的定义，这就是 $\mathrm d\varphi_e([v,w])=[\mathrm d\varphi_e(v),\mathrm d\varphi_e(w)]$。微分是线性的，所以它是 Lie 代数同态。

> 续见 proofs/imp.lieg-homdiff.3.md
