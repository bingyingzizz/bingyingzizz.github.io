# 把相关条件改写为对函数的作用，再复合两次
`imp.related-vector-fields` · 推出 · strong 边 · 根 `../`

`def.related-vector-fields` 相关向量场 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `prop.vector-field-derivation` 光滑向量场与导子 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 → `prop.related-vector-fields` 相关向量场的括号

**(2)** 对 $f\in C^\infty(M)$ 两次使用 (1)，
$$X_1\bigl(X_2(f\circ F)\bigr)=X_1\bigl((Y_2f)\circ F\bigr)=\bigl(Y_1(Y_2f)\bigr)\circ F.$$
交换下标后相减，得 $[X_1,X_2](f\circ F)=\bigl([Y_1,Y_2]f\bigr)\circ F$。由 `prop.lie-bracket-coordinate`，两个括号都是光滑向量场，再用 (1) 即得结论。

**(3)** 由链式法则，$(F\circ\gamma)'(t)=\mathrm dF_{\gamma(t)}(\dot\gamma(t))=\mathrm dF_{\gamma(t)}(X_{\gamma(t)})=Y_{F(\gamma(t))}$。

> 续见 proofs/imp.related-vector-fields.3.md
