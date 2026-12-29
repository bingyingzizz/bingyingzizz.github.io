# 先求基点的稳定子，再沿轨道共轭
`imp.left-coset-action` · 推出 · strong 边 · 根 `../`

`def.normal-subgroup` 正规子群 + `def.group-action` 群作用 + `def.orbit` 轨道 + `def.stabilizer` 稳定子 + `lem.stabilizers-in-orbit-conjugate` 同一轨道上的稳定子共轭 → `lem.left-coset-action` 左陪集上的作用与稳定子

由稳定子的定义，$g$ 固定 $H$ 当且仅当 $gH=H$。这等价于 $g\in H$，因为 $g=ge\in gH$，而 $H$ 内元素的左乘把 $H$ 双射到自身。由同一轨道上稳定子的共轭公式，$a\cdot H$ 的稳定子是 $aHa^{-1}$。要求 $K$ 的每个元素都在这个稳定子里，正是所述包含关系。

> 设 $H$ 是群 $G$ 的子群。左乘 $g\cdot(aH)=(ga)H$ 在左陪集集合 $G/H$ 上给出传递的群作用。陪集 $aH$ 的稳定子为 $aHa^{-1}$。

因此，对任意子群 $K\le G$，$K$ 的每个元素都固定 $aH$ 当且仅当 $K\le aHa^{-1}$。
