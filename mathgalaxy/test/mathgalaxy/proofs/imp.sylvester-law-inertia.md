# 逐次分出非退化直线，再用投影确定正负维数
`imp.sylvester-law-inertia` · 推出 · strong 边 · 根 `../`

`def.inertia-index` 惯性指数 + `prop.form-splitting` 非退化子空间的正交分解 + `prop.form-coordinates` 双线性型的坐标与合同换基 + `thm.nth-root` n 次方根 → `thm.sylvester-law-inertia` 惯性定理

**构造标准形。** 令 $\beta(x,y)=x^{\mathsf T}Ay$。若 $Q$ 恒为零，由 $2\beta(x,y)=Q(x+y)-Q(x)-Q(y)$ 知 $\beta=0$，包括零维情形。否则选 $Q(v)\ne0$，由非负数的方根存在唯一性令 $e=v/\sqrt{|Q(v)|}$。直线 $\mathbb{R}e$ 上的系数是 $1$ 或 $-1$，故限制非退化。由非退化子空间的正交分解，可在它的正交补上重复这一步。维数每次降一，最后在剩余零型空间中任选基。将基按正、负、零排列，由合同换基公式得到三个块，暂记大小为 $a,b,c$。

> 续见 proofs/imp.sylvester-law-inertia.2.md
