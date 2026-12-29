# 用自由消解计算 Ext 再翻译成函数
`imp.bar-compute` · 推出 · strong 边 · 根 `../`

`def.bar-resolution` 标准消解 + `prop.bar-resolution-exact` 标准消解的正合性 + `prop.invariants-evaluation` 不变量函子的表示 + `thm.ext-balanced` 扩展群的双边算法 → `prop.group-cohom-compute` 用标准消解计算群上同调

**第一步。** 由 `prop.bar-resolution-exact`，标准增广复形是平凡模的自由消解。

**第二步。** 由 `prop.invariants-evaluation`，在 $1$ 处求值得到自然同构 $\operatorname{Hom}_{R[G]}(R,M)\cong M^G$，其中 $R$ 带平凡作用。由其 Ext 表示得到 $H^{n}(G, M) = \operatorname{Ext}^{n}_{R[G]}(R, M)$，而扩展群可以用第一个变量的投射消解计算（`thm.ext-balanced`）：
$$H^{n}(G, M) \cong H^{n}\bigl(\operatorname{Hom}_{R[G]}(B_{\bullet}, M)\bigr).$$

> 续见 proofs/imp.bar-compute.2.md
