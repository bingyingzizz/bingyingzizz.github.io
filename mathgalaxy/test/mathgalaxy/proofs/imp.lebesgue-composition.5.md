# 把正测度集拉回到零集的子集
`imp.lebesgue-composition` · 推出 · strong 边 · 根 `../`

`def.lebesgue-measurable` Lebesgue 可测 + `thm.completion` 测度完备化定理 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `prop.measure-basic` 测度的基本性质 + `ax.choice` 选择公理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.monotone-inverse` 反函数连续 → `ex.lebesgue-composition` 连续内函数与 Lebesgue 可测外函数的复合反例

于是 $B=h^{-1}(A)\subset C$ 由完备性可测。将 $h^{-1}$ 在区间外延拓为恒等映射得连续的 $g$，而 $\mathbf1_B\circ g=\mathbf1_A$ 不可测。
