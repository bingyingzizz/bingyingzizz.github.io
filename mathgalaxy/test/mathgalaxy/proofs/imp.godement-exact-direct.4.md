# 逐点取内射消解，直接验证各项无环
`imp.godement-exact-direct` · 推出 · strong 边 · 根 `../`

`def.godement-resolution` Godement 消解 + `prop.stalk-separated` 茎与分离预层 + `def.flabby-sheaf` 松弛层 + `thm.mod-enough-injectives` 足够多内射对象 + `prop.skyscraper-injective` 天际线层是内射层 + `thm.derived-long-exact` 导出函子的长正合列 + `cor.section-functor-limits` 截面函子保小极限 + `ax.choice` 选择公理 → `prop.godement-resolution-acyclic` Godement 消解计算层上同调

**维数转移。** 对上述短正合列用 `thm.derived-long-exact`，得
$$\operatorname{coker}(\Gamma(X,C^q)\to\Gamma(X,Q^{q+1}))\cong H^1(X,Q^q),\qquad
H^i(X,Q^{q+1})\cong H^{i+1}(X,Q^q)\quad(i\ge1).$$
由 `cor.section-functor-limits`，截面函子左正合，所以截面复形的 $q$ 次闭元就是 $\Gamma(X,Q^q)$。零次给出 $\Gamma(X,\mathcal F)$。当 $q>0$ 时，除去边界得到 $H^1(X,Q^{q-1})$，再反复应用第二个同构即得 

> 续见 proofs/imp.godement-exact-direct.5.md
