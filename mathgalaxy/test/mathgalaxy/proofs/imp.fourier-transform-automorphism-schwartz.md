# 由反演公式与反射算子给出双侧逆
`imp.fourier-transform-automorphism-schwartz` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-schwartz` Schwartz 函数的 Fourier 变换 + `prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `def.integral-complex` 复函数的积分 + `thm.fourier-inversion` Fourier 反演公式 + `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身 → `cor.fourier-transform-automorphism-schwartz` Fourier 变换是 Schwartz 空间的自同构

**线性。** 由 `prop.schwartz-pointwise-algebra`，$\mathcal S(\mathbb R)$ 是复向量空间。$R$ 按点取值，显然线性。$\mathcal F$ 与 $\mathcal F^*$ 的定义积分（`def.fourier-transform-schwartz`）绝对收敛，按 `def.integral-complex` 分解为实部、虚部，再用实积分的线性性得 $\mathcal F(au+bv)=a\,\mathcal Fu+b\,\mathcal Fv$（$a,b\in\mathbb C$），$\mathcal F^*$ 同理。

> 续见 proofs/imp.fourier-transform-automorphism-schwartz.2.md
