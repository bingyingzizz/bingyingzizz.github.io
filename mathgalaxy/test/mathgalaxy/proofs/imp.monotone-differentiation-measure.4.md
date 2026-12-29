# 用区间质量比求右连续版本的导数，再夹住原差商
`imp.monotone-differentiation-measure` · 推出 · strong 边 · 根 `../`

`prop.monotone-jumps` 单调函数的跳跃间断点至多可数 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `thm.lebesgue-radon-nikodym` Lebesgue–Radon–Nikodym 定理 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.rn-pointwise` Radon–Nikodym 导数的点态公式 → `thm.monotone-differentiable` 单调函数几乎处处可导

在 $F$ 连续且 $G$ 可导的点，$F(x)=G(x)$。由单调性，$G(x+h-h^2)\le F(x+h)\le G(x+h)$。减去 $G(x)$ 再除以 $h$，负增量时不等号反向。因 $(h-h^2)/h\to1$，两端差商同趋于 $G^{\prime}(x)$。
