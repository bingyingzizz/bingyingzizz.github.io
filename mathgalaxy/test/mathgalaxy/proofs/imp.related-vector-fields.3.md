# 把相关条件改写为对函数的作用，再复合两次
`imp.related-vector-fields` · 推出 · strong 边 · 根 `../`

`def.related-vector-fields` 相关向量场 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `prop.vector-field-derivation` 光滑向量场与导子 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 → `prop.related-vector-fields` 相关向量场的括号

**(4)** 记 $Z=F_*X$。与 (1) 相同的逐点计算给出 $(Zf)\circ F=X(f\circ F)$，即 $Zf=\bigl(X(f\circ F)\bigr)\circ F^{-1}$，它对每个光滑的 $f$ 都光滑。由 `prop.vector-field-derivation`，$Z$ 光滑。按定义 $X_i$ 与 $F_*X_i$ 是 $F$ 相关的，由 (2)，$[X_1,X_2]$ 与 $[F_*X_1,F_*X_2]$ 也是 $F$ 相关的。$F$ 是双射，所以与给定向量场相关的向量场只有一个，等式成立。∎
