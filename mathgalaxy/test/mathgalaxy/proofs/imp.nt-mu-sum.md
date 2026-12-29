# $\sum_{d\mid n}\mu(d) = [n=1]$：二项式展开
`imp.nt-mu-sum` · 推出 · strong 边 · 根 `../`

`thm.binomial` 二项式定理 + `def.dirichlet-convolution` Dirichlet 卷积 + `def.multiplicative-function` 积性函数 + `def.mobius-function` Möbius 函数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `thm.mu-sum` Möbius 和的恒等式

互素两数的素因子集合不交。若其一有平方因子，乘积的函数值与两个函数值之积都为零。若两者均无平方因子，乘积的不同素因子个数为二者之和，符号相乘。因此 $\mu$ 积性，但 $\mu(4)=0\ne\mu(2)^2$。按卷积定义，所求和即 $(\mu*\mathbf1)(n)$。

$n = 1$：只有 $d = 1$，和为 $1$。

$n > 1$：由算术基本定理写出唯一素因子分解 $n = p_{1}^{e_{1}}\cdots p_{r}^{e_{r}}$，$r \ge 1$。$\mu(d) \ne 0$ 只当 $d$ 由**互异**素因子组成，故

$$\sum_{d \mid n}\mu(d) = \sum_{S \subseteq \{1,\cdots,r\}} (-1)^{\#S} = \sum_{k=0}^{r}\binom{r}{k}(-1)^{k} = (1-1)^{r} = 0 .$$

> 续见 proofs/imp.nt-mu-sum.2.md
