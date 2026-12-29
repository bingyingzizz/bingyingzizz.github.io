# 在生成余极限等价关系的箭头上检验代表
`imp.ind-composition` · 推出 · strong 边 · 根 `../`

`def.ind-object` Ind-对象 + `def.limit` 极限/余极限 + `prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `def.category` 范畴 → `prop.ind-composition` Ind-对象态射的复合

**相容性。** 设 $u:X_{i'}\to X_i$ 是 $X$ 的过渡态射。由 $\varphi$ 的相容性，$au$ 代表 $\varphi_{i'}$，故 $(\psi\varphi)_{i'}$ 由 $bau$ 代表，它正是 $(\psi\varphi)_i$ 的代表 $ba$ 与 $u$ 的复合。所以 $(\psi\varphi)_i$ 组成 $\varprojlim_i\varinjlim_k\operatorname{Hom}_{\mathcal C}(X_i,Z_k)$ 的元素。

**范畴公理。** 再取态射 $Z\to W$，设它在 $k$ 处由 $c$ 代表。两种结合次序在 $i$ 处都由 $cba$ 代表。对过渡态射 $u:X_{i'}\to X_i$，$1_{X_i}u=u=u1_{X_{i'}}$ 与 $1_{X_{i'}}$ 同类，所以各 $1_{X_i}$ 的类组成一个态射 $X\to X$。取代表复合即知它对两侧都是单位。

> 续见 proofs/imp.ind-composition.3.md
