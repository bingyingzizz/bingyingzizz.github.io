# Bernoulli 数的生成函数与多项式恒等式
`imp.bernoulli-identities` · 推出 · strong 边 · 根 `../`

`def.bernoulli-number` 伯努利数 + `def.formal-power-series` 形式幂级数 + `thm.binomial` 二项式定理 + `def.binomial-coefficient` 二项式系数 + `def.factorial` 阶乘 → `prop.bernoulli-identities` Bernoulli 数的生成函数与多项式恒等式

把 $F(t)$ 乘以 $(E(t)-1)/t$，其常数项为一，$n\ge1$ 时 $t^n$ 的系数为 $\sum_{k=0}^n\binom{n+1}kB_k/(n+1)!=0$。故生成函数等式成立。
由二项式公式逐项比较得 $E(ut)E(vt)=E((u+v)t)$。所以 $E(-t)E(t)=1$，代入得 $F(-t)=F(t)+t$，比较奇次项即得所述数值。
由多项式定义，$F(t)E(xt)=\sum_{n\ge0}B_n(x)t^n/n!$。对系数多项式关于 $x$ 求导，左端变为 $tF(t)E(xt)$。将 $x$ 换成 $x+1$ 再减原式，左端变为 $F(t)E(xt)(E(t)-1)=tE(xt)$。分别比较系数即得两式。
