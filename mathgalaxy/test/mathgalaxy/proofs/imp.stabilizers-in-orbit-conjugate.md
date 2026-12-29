# 由群作用公理直接推出
`imp.stabilizers-in-orbit-conjugate` · 推出 · strong 边 · 根 `../`

`def.group-action` 群作用 + `def.orbit` 轨道 + `def.stabilizer` 稳定子 → `lem.stabilizers-in-orbit-conjugate` 同一轨道上的稳定子共轭

因两点在同一轨道上，取 $g$ 使 $t=g\cdot s$。按稳定子的定义，对 $h\in G$，由群作用公理，$h\cdot t=t$ 当且仅当 $(g^{-1}hg)\cdot s=s$，即 $g^{-1}hg\in\operatorname{Stab}(s)$，即 $h\in g\operatorname{Stab}(s)g^{-1}$。 ∎

> 设群 $G$ 作用于集合 $X$，$s,t$ 在同一轨道上，取 $g\in G$ 使 $t=g\cdot s$，$\operatorname{Stab}(x)$ 表示固定 $x$ 的群元素之集。则 $\operatorname{Stab}(t)=g\operatorname{Stab}(s)g^{-1}$。
