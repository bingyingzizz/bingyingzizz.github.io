# 取左不变分布过单位元的极大积分叶
`imp.lieg-subalgebra` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `prop.involutive-frame` 对合性的局部标架判据 + `thm.frobenius` Frobenius 定理 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.inverse-function` 逆映射定理 + `def.lie-subgroup` Lie 子群 → `thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群

**到叶的映射。** 设 $f:N\to G$ 是光滑映射且 $f(N)\subseteq H$，下证 $f:N\to H$ 也光滑。取平坦坐标盒。盒中与 $H$ 相交的积分片都含于 $H$，它们是 $H$ 中两两不交的非空开集。$H$ 第二可数，故这样的片至多可数，它们的横向坐标只取至多可数个值。在 $N$ 中任一点取连通小邻域，使其像落在盒中。$f$ 的横向坐标在该邻域上连续且只取至多可数个值，像又是连通的，故为常数。因此 $f$ 把

> 续见 proofs/imp.lieg-subalgebra.5.md
