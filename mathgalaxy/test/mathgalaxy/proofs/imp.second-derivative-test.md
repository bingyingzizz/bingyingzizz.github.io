# 沿直线用一元 Taylor 公式，结合对称矩阵的谱估计
`imp.second-derivative-test` · 推出 · strong 边 · 根 `../`

`thm.chain-rule-multi` 多元链式法则 + `thm.taylor` Taylor 公式 + `thm.mixed-partials` 混合偏导相等 + `thm.spectral-theorem` 谱定理（实对称） → `thm.second-derivative-test` 极值判别（Hessian 判据）

取 $a$ 附近包含于 $U$ 的开球，令 $h\ne0$ 且 $a+h$ 在球内。对 $\varphi(t)=f(a+th)$ 用两次链式法则得 $\varphi^\prime(0)=0$ 与 $\varphi^{\prime\prime}(t)=h^{\mathsf T}H_f(a+th)h$。在 $[0,1]$ 上用一元 Taylor 公式的一阶多项式和二阶 Lagrange 余项，存在 $\theta\in(0,1)$ 使

$$f(a+h)-f(a)=\tfrac12 h^{\mathsf T}H_f(a)h+R(h),\qquad |R(h)|\le\tfrac12\|H_f(a+\theta h)-H_f(a)\|\|h\|^2.$$

这里矩阵取算子范数。因 Hessian 各项连续且 $\|\theta h\|\le\|h\|$，对每个 $\varepsilon>0$，充分小的 $h$ 均满足 $|R(h)|\le\varepsilon\|h\|^2$。

> 续见 proofs/imp.second-derivative-test.2.md
