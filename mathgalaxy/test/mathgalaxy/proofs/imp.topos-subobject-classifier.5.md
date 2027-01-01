# 用闭筛记录截面何处落入子层
`imp.topos-subobject-classifier` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `thm.giraud` Giraud 定理 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `prop.terminal-power-classifier` 子对象分类子等价于终对象的幂对象 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `def.elementary-topos` 初等拓扑斯 + `def.closed-sieve` 闭筛与筛的闭包 + `prop.closed-sieve-closure` Grothendieck 拓扑的筛闭包性质 → `prop.topos-subobject-classifier` Grothendieck 拓扑斯的子对象分类子

**分类映射。** 对子层 $A\subseteq F$ 与截面 $x\in F(U)$，令 $\chi_A(x)$ 由所有使 $F(f)(x)\in A(V)$ 的箭头 $f:V\to U$ 组成，这是一个筛。若 $f^*\chi_A(x)$ 覆盖 $V$，则 $F(f)(x)$ 在一个覆盖筛的各支上都落在 $A$ 中。这些限制在层 $A$ 中粘合，由 $F$ 的分离性，粘合结果就是 $F(f)(x)$，故 $f\in\chi_A(x)$。所以 $\chi_A(x)$ 是闭筛。又 $g^*\chi_A(x)=\chi_A(F(g)(x))$，故 $\chi_A:F\to\Omega$ 是层态

> 续见 proofs/imp.topos-subobject-classifier.6.md
