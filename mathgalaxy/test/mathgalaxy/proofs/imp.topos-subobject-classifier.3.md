# 用闭筛记录截面何处落入子层
`imp.topos-subobject-classifier` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `thm.giraud` Giraud 定理 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `prop.terminal-power-classifier` 子对象分类子等价于终对象的幂对象 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `def.elementary-topos` 初等拓扑斯 + `def.closed-sieve` 闭筛与筛的闭包 + `prop.closed-sieve-closure` Grothendieck 拓扑的筛闭包性质 → `prop.topos-subobject-classifier` Grothendieck 拓扑斯的子对象分类子

**$\Omega$ 是层。** 设 $R$ 覆盖 $U$，闭筛 $S,S'$ 沿每个 $r\in R$ 的拉回相同。取 $h\in S$。对每个 $g\in h^*R$，有 $hg\in R$ 且 $hg\in S$，故 $(hg)^*S'=(hg)^*S$ 是最大筛，即 $hg\in S'$。因此 $h^*R\subseteq h^*S'$，后者覆盖，由闭性 $h\in S'$。交换两者的位置即得 $S=S'$。

> 续见 proofs/imp.topos-subobject-classifier.4.md
