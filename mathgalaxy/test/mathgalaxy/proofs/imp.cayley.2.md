# 由左乘作用把群嵌入对称群
`imp.cayley` · 推出 · strong 边 · 根 `../`

`prop.action-permutations` 群作用与置换表示 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 → `thm.cayley` Cayley 定理

**第三步：作用自由，故同态单。** 若 $gh=h$，两边右乘 $h^{-1}$ 即得 $g=e$，因此左乘作用是自由作用。若 $\rho(g)=\rho(k)$，在单位元处求值就有 $g=ge=ke=k$，故 $\rho$ 是单射。

> 续见 proofs/imp.cayley.3.md
