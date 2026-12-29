# 阿贝尔层化与上同调交换
`imp.higher-presheaf-zero-sheafify` · 推出 · strong 边 · 根 `../`

`prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `def.sheaf-cohomology` 层上同调 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 → `prop.higher-cohomology-presheaf-zero` 高次上同调预层的关联层为零

记 $a$ 为层化，$\iota$ 为层到预层的含入，$a$ 是它的左伴随。由阿贝尔层化的正合性，$a$ 保持核与余核，且限制在层上自然同构于恒等。由 `thm.topos-abelian-grothendieck` 和 `prop.grothendieck-enough-injectives` 取 $M$ 的内射消解 $I^{\bullet}$。预层 $U \mapsto H^{n}(U, M)$ 就是预层复形 $\iota I^{\bullet}$ 的第 $n$ 个上同调。上同调由核与余核计算，故 $a\bigl(H^{n}(\iota I^{\bullet})\bigr) = H^{n}(a \iota I^{\bullet}) = H^{n}(I^{\bullet})$，而 $n \ne 0$ 时层复形 $I^{\bullet}$ 在第 $n$ 次正合。故关联层为零。$\blacksquare$
