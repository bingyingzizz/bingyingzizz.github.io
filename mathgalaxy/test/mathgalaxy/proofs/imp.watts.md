# 由秩一自由模的比较映射诱导余核同构
`imp.watts` · 推出 · strong 边 · 根 `../`

`thm.hom-tensor-adjunction-mod` 张量与内同态的伴随 + `prop.tensor-right-exact` 张量函子右正合 + `def.exact-functor` 正合函子 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 → `thm.watts` 张量函子的刻画

令 $P=F(R)$。映射 $M\to\operatorname{Hom}_R(P,F(M))$ 把 $m$ 送到 $F(\rho_m)$。因 $\rho_{am+bm'}=a\rho_m+b\rho_{m'}$ 且 $F$ 是 $R$-线性的，这个映射线性。由 `thm.hom-tensor-adjunction-mod` 的伴随，它对应于陈述中的 $\tau_M:M\otimes_R P\to F(M)$。任意 $h:M\to N$ 都满足 $h\rho_m=\rho_{h(m)}$，故 $\tau$ 自然。

$\tau_R$ 将 $r\otimes y$ 送到 $ry$，逆为 $y\mapsto1\otimes y$。由 `thm.right-adjoint-preserves-limits` 的对偶结论，张量函子作为左伴随保持直和，$F$ 按假设也保持直和。对每个直和含入用自然性，得到 $\tau_{R^{(I)}}$ 就是各个 $\tau_R$ 的直和，因而是同构。

> 续见 proofs/imp.watts.2.md
