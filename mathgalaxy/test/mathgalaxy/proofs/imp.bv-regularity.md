# 化归到递增函数 $\implies BV$ 的正则性
`imp.bv-regularity` · 推出 · strong 边 · 根 `../`

`thm.bv-jordan` 有界变差函数的 Jordan 分解 + `thm.monotone-differentiable` 单调函数几乎处处可导 → `prop.bv-regularity` 有界变差函数的正则性

分别将实部、虚部分解成两个有界递增函数之差。对每个递增分量，左右极限分别是左侧值的上确界与右侧值的下确界，两端极限分别是全体值的下确界与上确界。有界性保证它们有限。由 `thm.monotone-differentiable`，每个分量至多有可数个间断点，且它与其右极限函数几乎处处同时可导、导数相等。取四个分量间断集的并仍至多可数，取四个导数例外集的并仍为零集。按原线性组合相加即得结论。
