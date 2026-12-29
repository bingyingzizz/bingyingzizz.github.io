# 限制切片卡，并由浸入的局部标准形构造切片卡
`imp.embedded-submanifold-structure` · 推出 · strong 边 · 根 `../`

`def.embedded-submanifold` 嵌入子流形 + `prop.immersion-local-form` 浸入与淹没的局部标准形 → `prop.embedded-submanifold-structure` 嵌入子流形的光滑结构

**第 1 条。** 对切片卡 $(U,\varphi)$，令 $\varphi_S:U\cap S\to\mathbb R^k$ 为 $\varphi$ 的前 $k$ 个坐标的限制。它的像是 $\{y\in\mathbb R^k:(y,0)\in\varphi(U)\}$，这是 $\mathbb R^k$ 的开集。它的逆 $y\mapsto\varphi^{-1}(y,0)$ 连续，所以 $\varphi_S$ 是同胚。设 $(V,\psi)$ 是另一张切片卡，则转移映射把 $y$ 送到 $\psi\circ\varphi^{-1}(y,0)$ 的前 $k$ 个坐标，因而光滑。子空间继承 Hausdorff 性与第二可数性，故这些卡使 $S$ 成为 $k$ 维光滑流形。在切片卡中，包含映射 $i$ 写作 $y\mapsto(y,0)$，它光滑且微分是单射。$S$ 取的正是子空间拓扑，所以 $i$ 是到像的同胚。因此 $i$ 是光滑嵌入。

> 续见 proofs/imp.embedded-submanifold-structure.2.md
