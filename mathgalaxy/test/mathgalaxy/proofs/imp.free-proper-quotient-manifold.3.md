# 取不交邻域构造商图卡
`imp.free-proper-quotient-manifold` · 推出 · strong 边 · 根 `../`

`def.group-action` 群作用 + `def.smooth-manifold` 光滑流形 + `def.topological-manifold` 拓扑流形 + `def.manifold-chart` 图卡 → `lem.free-proper-quotient-manifold` 有限群自由光滑作用的商流形

**图册**：按 `def.manifold-chart` 取 $M$ 的图卡 $(U,\varphi)$ 且 $U$ 满足上条；定义 $M/\Gamma$ 上的卡 $(\pi(U),\varphi\circ(\pi|_{U})^{-1})$。这些 $\pi(U)$ 覆盖 $M/\Gamma$。若 $z\in U$ 且 $\pi(z)\in\pi(U)\cap\pi(V)$，取 $h\in\Gamma$ 使 $hz\in V$；在 $z$ 附近 $\pi|_{V}^{-1}\circ\pi=h$（因为 $\pi\circ h=\pi$，且 $hu\in V$ 对 $u$ 靠近 $z$ 成立），故转移映射局部等于 $\psi\circ h\circ\varphi^{-1}$，是光滑的。由 `def.smooth-manifold`，这些图卡相容。商映射在相应图卡下为恒等映射，因而是局部微分同胚。

> 续见 proofs/imp.free-proper-quotient-manifold.4.md
