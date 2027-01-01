# 比较两侧相关的左不变向量场
`imp.lieg-homdiff` · 推出 · strong 边 · 根 `../`

`def.left-invariant-field` 左不变向量场 + `prop.left-invariant-fields` 左不变场的求值与括号 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.related-vector-fields` 相关向量场的括号 + `def.lie-algebra-of-group` Lie 群的 Lie 代数 → `prop.lie-group-hom-differential` Lie 群同态的微分

对 $v\in T_eG$，令 $v_1=\mathrm d\varphi_e(v)\in T_eH$，并记 $X=\tilde v$、$X_1=\widetilde{v_1}$ 为 $G$ 与 $H$ 上生成的左不变向量场。由 $\varphi\circ L_g=L_{\varphi(g)}\circ\varphi$ 和 `prop.differential-chain-rule`，

$$\mathrm d\varphi_g(X_g)=\mathrm d(\varphi\circ L_g)_e(v)=\mathrm d(L_{\varphi(g)})_e(v_1)=(X_1)_{\varphi(g)}.$$

> 续见 proofs/imp.lieg-homdiff.2.md
