# 由反演公式与反射算子给出双侧逆
`imp.fourier-transform-automorphism-schwartz` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-schwartz` Schwartz 函数的 Fourier 变换 + `prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `def.integral-complex` 复函数的积分 + `thm.fourier-inversion` Fourier 反演公式 + `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身 → `cor.fourier-transform-automorphism-schwartz` Fourier 变换是 Schwartz 空间的自同构

**映到自身。** $R$：$(Rg)^{(n)}(x)=(-1)^ng^{(n)}(-x)$，$|x|^k|(Rg)^{(n)}(x)|=|{-x}|^k|g^{(n)}(-x)|\le p_{n,k}(g)$，故 $Rg\in\mathcal S$，$R^2=\mathrm{Id}$。$\mathcal F$：`thm.fourier-transform-schwartz-to-schwartz`。$\mathcal F^*$：$(\mathcal F^*g)(x)=\int g(\xi)e^{2\pi ix\xi}d\xi=(\mathcal Fg)(-x)=(R\mathcal Fg)(x)$（这只是对 $\hat g$ 在 $-x$ 处取值，没有换元），所以 $\mathcal F^*=R\mathcal F$，即 (1)，

> 续见 proofs/imp.fourier-transform-automorphism-schwartz.3.md
