# 逐点计算极限，再对预层余极限施层化
`imp.site-properties` · 推出 · strong 边 · 根 `../`

`thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `thm.sheafification` 层化 + `def.sheaf` 层 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 → `prop.site-properties` 层范畴的极限与余极限

记 $a$ 为层化，$\iota$ 为层到预层的含入。由 `thm.sheafification`，$a$ 是 $\iota$ 的左伴随，且 $a\iota\cong\mathrm{id}$。

**存在性。** 预层极限逐点计算。对每个覆盖筛 $R$，取值与 $\operatorname{Hom}(R,-)$ 都保极限，故层条件中的双射取极限后仍是双射。层图 $D$ 的余极限是 $a(\varinjlim^{\mathrm{P}} D)$，其中 $\varinjlim^{\mathrm{P}}$ 是预层（逐点）余极限。$\blacksquare$
