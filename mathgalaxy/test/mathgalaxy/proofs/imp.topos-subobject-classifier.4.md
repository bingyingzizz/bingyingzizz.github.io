# 用闭筛记录截面何处落入子层
`imp.topos-subobject-classifier` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `thm.giraud` Giraud 定理 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `prop.terminal-power-classifier` 子对象分类子等价于终对象的幂对象 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `def.elementary-topos` 初等拓扑斯 + `def.closed-sieve` 闭筛与筛的闭包 + `prop.closed-sieve-closure` Grothendieck 拓扑的筛闭包性质 → `prop.topos-subobject-classifier` Grothendieck 拓扑斯的子对象分类子

再设 $(S_r)_{r\in R}$ 是匹配族，即 $S_{rg}=g^*S_r$。令 $S_0$ 由所有 $rg$ 组成，其中 $r\in R$、$g\in S_r$，这是一个筛。若 $rg=r'g'$ 且 $g'\in S_{r'}$，则 $g^*S_r=S_{rg}=S_{r'g'}=g'^*S_{r'}$ 是最大筛，故 $g\in S_r$。这说明 $r^*S_0=S_r$，从而 $r^*\overline{S_0}=\overline{S_r}=S_r$。所以 $\overline{S_0}$ 是所求的粘合，$\Omega$ 满足 `def.sheaf` 的条件。

> 续见 proofs/imp.topos-subobject-classifier.5.md
