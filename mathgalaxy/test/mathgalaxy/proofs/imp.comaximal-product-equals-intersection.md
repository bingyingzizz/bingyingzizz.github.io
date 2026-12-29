# 由 Bézout 分解对理想个数归纳
`imp.comaximal-product-equals-intersection` · 推出 · strong 边 · 根 `../`

`thm.crt-rings` 中国剩余定理（环论形式） + `prop.comaximal-unit` 互素理想的单位分解 + `def.ideal-sum-product` 理想的和与积 → `prop.comaximal-product-equals-intersection` 两两互素理想的积等于交

两个理想 $I+J=R$ 时由互素理想的单位分解取 $1=u+v$（$u\in I$，$v\in J$）。对 $x\in I\cap J$ 有 $x=xu+xv\in IJ$，反向包含显然。

一般情形对 $k$ 归纳。记 $J=I_k$。对每个 $i<k$ 取 $u_i\in I_i$ 使 $u_i\equiv1\pmod J$，则乘积 $u_1\cdots u_{k-1}$ 属于 $I_1\cdots I_{k-1}$ 且模 $J$ 余 $1$，故该积与 $J$ 互素。用两个理想的情形与归纳假设得结论，再由中国剩余定理得同构。 ∎
