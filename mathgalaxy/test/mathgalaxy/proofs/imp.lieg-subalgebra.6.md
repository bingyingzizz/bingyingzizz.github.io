# 取左不变分布过单位元的极大积分叶
`imp.lieg-subalgebra` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `prop.involutive-frame` 对合性的局部标架判据 + `thm.frobenius` Frobenius 定理 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.inverse-function` 逆映射定理 + `def.lie-subgroup` Lie 子群 + `lem.maximal-integral-leaf-weakly-embedded` 极大积分叶的弱嵌入性质 → `thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群

**唯一性。** 设 $K$ 是另一个满足条件的连通 Lie 子群，$j:K\to G$ 是包含映射。对 $k\in K$，由 $j\circ L_k=L_k\circ j$ 和链式法则，$\mathrm dj_k(T_kK)=\mathrm d(L_k)_e(\mathfrak h)=D_k$。所以 $K$ 是过 $e$ 的连通积分流形，由极大性 $K\subseteq H$。按上一步，包含映射 $K\to H$ 光滑，它的微分单射，两边维数相同，由 `thm.inverse-function` 它是局部微

> 续见 proofs/imp.lieg-subalgebra.7.md
