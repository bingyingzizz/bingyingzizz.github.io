# 平方后作半轴伸缩，再交换积分次序
`imp.gaussian-integral` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `prop.nonnegative-improper-lebesgue` 非负连续函数的半轴积分 + `prop.integration-substitution` 换元积分 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.gaussian-first-moment` 高斯函数的半轴一阶矩 + `prop.arctan-half-line-integral` 反正切型半轴积分 → `prop.gaussian-integral` Gauss 积分

**(e) 整条直线。** $\varphi(t)=-t$ 在 $[-N,0]$ 上：$\int_{-N}^0g=\int_0^Ng$（`prop.integration-substitution`）。故 $\int_{[-N,N]}g=2\int_0^Ng\to2J=1$（分别对正负半轴应用截断公式），即 $\int_{\mathbb R}e^{-\pi x^2}dx=1$。∎
