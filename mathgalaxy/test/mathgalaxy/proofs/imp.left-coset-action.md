# 先求基点的稳定子，再沿轨道共轭
`imp.left-coset-action` · 推出 · strong 边 · 根 `../`

`def.normal-subgroup` 正规子群 + `def.group-action` 群作用 + `def.orbit` 轨道 + `def.stabilizer` 稳定子 + `lem.stabilizers-in-orbit-conjugate` 同一轨道上的稳定子共轭 → `lem.left-coset-action` 左陪集上的作用与稳定子

左陪集 $aH$ 是所有 $ah$（$h\in H$）组成的集合。将它逐点左乘 $g$ 就得到 $(ga)H$，故结果与代表元无关。单位元保持每个陪集，先乘 $g_2$ 再乘 $g_1$ 与乘 $g_1g_2$ 相同，满足左作用公理。任意两个陪集 $aH,bH$ 之间可用 $ba^{-1}$ 把前者送到后者，故只有一个轨道。

> 续见 proofs/imp.left-coset-action.2.md
