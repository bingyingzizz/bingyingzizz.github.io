# 对循环子群使用 Lagrange 定理
`imp.finite-group-power-order` · 推出 · strong 边 · 根 `../`

`prop.cyclic-model` 循环子群与元素的阶 + `thm.lagrange` Lagrange 定理 → `prop.finite-group-power-order` 有限群元素的阶整除群阶

考虑 $g$ 生成的循环子群 $H=\langle g\rangle$。由 `prop.cyclic-model`，$|H|=\operatorname{ord}(g)$ 且 $g^{|H|}=e$；由 `thm.lagrange`，$|H|\mid|G|$，故存在正整数 $m$ 使 $|G|=m|H|$。于是
$$g^{|G|}=(g^{|H|})^m=e.$$
