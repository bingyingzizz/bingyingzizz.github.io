# 用闭筛记录截面何处落入子层
`imp.topos-subobject-classifier` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `thm.giraud` Giraud 定理 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `prop.terminal-power-classifier` 子对象分类子等价于终对象的幂对象 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `def.elementary-topos` 初等拓扑斯 + `def.closed-sieve` 闭筛与筛的闭包 → `prop.topos-subobject-classifier` Grothendieck 拓扑斯的子对象分类子

**闭包。** 按 `def.closed-sieve`，对 $U$ 上的筛 $S_0$，令 $\overline{S_0}$ 由所有使 $f^*S_0$ 覆盖的箭头 $f$ 组成。由拉回稳定性，它是包含 $S_0$ 的筛。若 $f^*\overline{S_0}$ 覆盖，则对其中每个 $g$，筛 $g^*(f^*S_0)=(fg)^*S_0$ 覆盖，由传递性 $f^*S_0$ 覆盖，即 $f\in\overline{S_0}$。故 $\overline{S_0}$ 是闭筛。由定义，$S_0$ 是闭筛当且仅当 $\overline{S_0}=S_0$，并且 $h^*\overline{S_0}=\overline{h^*S_0}$。特别地，闭筛的拉回仍是闭筛，$\Omega$ 是预

> 续见 proofs/imp.topos-subobject-classifier.3.md
