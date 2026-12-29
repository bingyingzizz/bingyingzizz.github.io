# 加法函子保映射锥与同伦
`imp.additive-functor-preserves-triangles` · 推出 · strong 边 · 根 `../`

`def.additive-functor` 加法函子 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 + `def.homotopy` 同伦 → `prop.additive-functor-preserves-triangles` 加法函子保导出三角

**$F$ 保映射锥。** 由 `prop.additive-iff-preserves-biproduct`，加法函子保有限双积连同其含入与投影，故 $F\bigl(M(f)^{n}\bigr) \cong FK^{n+1} \oplus FL^{n}$，而分块微分逐项作用：
$$F\begin{pmatrix} -d_{K}^{n+1} & 0 \\ f^{n+1} & d_{L}^{n} \end{pmatrix} = \begin{pmatrix} -Fd_{K}^{n+1} & 0 \\ Ff^{n+1} & Fd_{L}^{n} \end{pmatrix}.$$
按 `def.mapping-cone`，这正是 $M(Ff)$ 的微分。含入 $L \to M(f)$ 与投影 $M(f) \to K[1]$ 同样被送到对应的含入与投影，且 $F(K[1]) = (FK)[1]$（微分的符号被加性保持）。

> 续见 proofs/imp.additive-functor-preserves-triangles.3.md
