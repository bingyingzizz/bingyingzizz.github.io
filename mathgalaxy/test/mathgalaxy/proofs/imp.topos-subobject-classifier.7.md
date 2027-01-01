# 用闭筛记录截面何处落入子层
`imp.topos-subobject-classifier` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `thm.giraud` Giraud 定理 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `prop.terminal-power-classifier` 子对象分类子等价于终对象的幂对象 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `def.elementary-topos` 初等拓扑斯 + `def.closed-sieve` 闭筛与筛的闭包 + `prop.closed-sieve-closure` Grothendieck 拓扑的筛闭包性质 → `prop.topos-subobject-classifier` Grothendieck 拓扑斯的子对象分类子

反之，设 $\chi:F\to\Omega$ 沿 $\mathrm{true}$ 拉回得到 $A$。对 $f:V\to U$，$f\in\chi(x)$ 当且仅当 $f^*\chi(x)=\chi(F(f)(x))$ 是最大筛，也就是 $F(f)(x)\in A(V)$。故 $\chi=\chi_A$。于是有双射 $\operatorname{Hom}(F,\Omega)\cong\operatorname{Sub}(F)$，它由拉回 $\mathrm{true}$ 给出，因而关于 $F$ 自然。按 `prop.terminal-power-classifier`，$\Omega$ 是子对象分类子。

> 续见 proofs/imp.topos-subobject-classifier.8.md
