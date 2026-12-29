# 把自同态代数看作有限维除法代数
`imp.schur-scalar-division` · 推出 · strong 边 · 根 `../`

`thm.schur-lemma` Schur 引理 + `cor.division-algebra-algebraically-closed` 代数闭域上的有限维除代数 → `cor.schur-scalar` 代数闭域上的 Schur 推论

由 Schur 引理，$D=\operatorname{End}_A(V)$ 是除法代数。设 $n=\dim_F V$，则 $D$ 是 $\operatorname{End}_F(V)$ 的线性子空间，维数至多为 $n^2$。标量算子 $\lambda\operatorname{id}_V$ 都在 $D$ 的中心，且 $V\ne0$ 保证标量嵌入单射。因此可用代数闭域上的有限维除法代数定理，得到 $D=F\operatorname{id}_V$。

> 结论：$F$ 代数闭且 $V$ 是有限维不可约表示时，$\operatorname{End}_A(V)=F\operatorname{id}_V$。这里不取特征值。
