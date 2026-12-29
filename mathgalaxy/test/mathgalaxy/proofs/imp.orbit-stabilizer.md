# 用轨道与陪集的双射计数
`imp.orbit-stabilizer` · 推出 · strong 边 · 根 `../`

`prop.stabilizer-subgroup` 稳定子是子群 + `prop.orbit-coset-bijection` 轨道与稳定子陪集的双射 + `thm.lagrange` Lagrange 定理 → `thm.orbit-stabilizer` 轨道–稳定子定理

由 `prop.stabilizer-subgroup`，$G_x$ 是子群，可以取左陪集。由 `prop.orbit-coset-bijection`，每个轨道点对应唯一一个左陪集。因此 $|Gx|=[G:G_x]$。对稳定子应用 `thm.lagrange` 得 $|G|=[G:G_x]|G_x|$。代入第一式便得到乘积公式和整除性。

> 设有限群 $G$ 作用在集合 $X$ 上，$x \in X$。则 $\operatorname{Stab}(x) \le G$ 且

$$\bigl| \operatorname{Orb}(x) \bigr| = [G : \operatorname{Stab}(x)] = \frac{|G|}{|\operatorname{Stab}(x)|}$$

特别地 $|\operatorname{Orb}(x)|$ 整除 $|G|$，且

$$|G| = \bigl| \operatorname{Orb}(x) \bigr| \cdot \bigl| \operatorname{Stab}(x) \bigr|$$

把 $g$ 按它将 $x$ 送到的点分组。送到同一点的元素恰好组成稳定子的一个左陪集。
