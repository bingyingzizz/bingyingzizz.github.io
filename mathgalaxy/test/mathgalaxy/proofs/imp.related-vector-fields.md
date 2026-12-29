# 把相关条件改写为对函数的作用，再复合两次
`imp.related-vector-fields` · 推出 · strong 边 · 根 `../`

`def.related-vector-fields` 相关向量场 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `prop.vector-field-derivation` 光滑向量场与导子 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 → `prop.related-vector-fields` 相关向量场的括号

**(1)** 对 $f\in C^\infty(M)$ 和 $p\in N$，由 `prop.differential-chain-rule`，
$$X(f\circ F)(p)=\mathrm d(f\circ F)_p(X_p)=\mathrm df_{F(p)}\bigl(\mathrm dF_p(X_p)\bigr),\qquad (Yf)(F(p))=\mathrm df_{F(p)}\bigl(Y_{F(p)}\bigr).$$
所以函数判据成立，当且仅当切向量 $\mathrm dF_p(X_p)$ 与 $Y_{F(p)}$ 对每个 $f$ 的作用相同。由 `prop.tangent-space-coordinates`，切向量由它给出的点导子唯一确定，这又等价于两个切向量相等。

> 续见 proofs/imp.related-vector-fields.2.md
