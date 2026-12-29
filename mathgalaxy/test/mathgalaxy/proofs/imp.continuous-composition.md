# 沿两个映射依次取开集的原像
`imp.continuous-composition` · 推出 · strong 边 · 根 `../`

`def.continuous-map` 连续映射 + `prop.preimage-composition` 复合映射的像与原像 → `prop.continuous-composition` 连续映射的复合

给定开集 $U\subseteq Z$，由 $g$ 连续知 $g^{-1}(U)$ 在 $Y$ 中开，再由 $f$ 连续知 $f^{-1}(g^{-1}(U))$ 在 $X$ 中开。由 `prop.preimage-composition`，后者恰是所有满足 $g(f(x))\in U$ 的点组成的集合，即 $(g\circ f)^{-1}(U)$。
