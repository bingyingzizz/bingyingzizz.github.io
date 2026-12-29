# 截口可测　`prop.section-measurable`　·　说明
根 `../`

取截口时只涉及可测空间，无须指定测度。即使原函数可积，截口也可能只在几乎处处可积。例如实线上取 Lebesgue 测度，$f(x,y)=\mathbf1_{\{0\}}(x)$ 支持在零测矩形 $\{0\}\times\mathbb R$ 上，但 $f_0$ 恒为 $1$，不可积。若改用完备化后的积空间，个别截口还可能不可测，见 `thm.fubini-complete`。
