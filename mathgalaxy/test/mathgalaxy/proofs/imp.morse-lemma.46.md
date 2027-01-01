# 积分形式的 Taylor 余项 + 对称矩阵的光滑配方 $\implies$ Morse 引理
`imp.morse-lemma` · 推出 · strong 边 · 根 `../`

`thm.taylor-integral-remainder` Taylor 公式（积分余项） + `thm.chain-rule-multi` 多元链式法则 + `thm.mvt` Lagrange 中值定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `thm.mixed-partials` 混合偏导相等 + `thm.inverse-function` 逆映射定理 + `thm.sylvester-law-inertia` 惯性定理 + `def.nondegenerate-critical-point` 非退化临界点 + `def.morse-index` Morse 指数 → `thm.morse-lemma` Morse 引理

 的负特征值个数，即 `def.morse-index` $\lambda$。$\blacksquare$

> 积分余项把函数在临界点附近的增量写成系数随点变化的二次型。Lagrange 余项的中间参数 $\theta$ 依赖于 $x$，该公式本身不保证能光滑地选取这个参数。由 $f \in C^{m+2}$ 可保证 $h_{ij} \in C^{m}$，因此得到的坐标至少为 $C^{m}$。配方所需的非零主元 $H_{ss}(0) \ne 0$ 可通过预先作线性坐标变换取得。
