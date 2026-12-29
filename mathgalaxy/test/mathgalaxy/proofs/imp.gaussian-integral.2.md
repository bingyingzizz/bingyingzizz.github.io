# 平方后作半轴伸缩，再交换积分次序
`imp.gaussian-integral` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `prop.nonnegative-improper-lebesgue` 非负连续函数的半轴积分 + `prop.integration-substitution` 换元积分 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.gaussian-first-moment` 高斯函数的半轴一阶矩 + `prop.arctan-half-line-integral` 反正切型半轴积分 → `prop.gaussian-integral` Gauss 积分

**(b) 内层换元。** 固定 $x>0$、$N>0$。取 $\varphi(t)=xt$ 在 $[0,N/x]$ 上，`prop.integration-substitution` 给 $\int_0^Ng(y)dy=\int_0^{N/x}x\,e^{-\pi x^2t^2}dt$。令 $N\to\infty$，两边由 `prop.nonnegative-improper-lebesgue` 递增收敛，得 $\int_0^\infty g(y)dy=\int_0^\infty x\,e^{-\pi x^2t^2}dt$（值在 $(0,\infty]$ 内相等）。

> 续见 proofs/imp.gaussian-integral.3.md
