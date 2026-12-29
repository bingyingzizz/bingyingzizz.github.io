# Dirichlet 卷积　`def.dirichlet-convolution`
Dirichlet 卷积
layer 20 · 定义 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=def.dirichlet-convolution)　·　[节点索引](../index.md)

相关性质与结果 · [Dirichlet 卷积的运算律与积性](./prop.dirichlet-convolution-laws.md)

对两个正整数上的复值函数 $f,g$，定义 $(f*g)(n)=\sum_{d\mid n}f(d)g(n/d)$，求和遍历正因数。记 $\varepsilon(1)=1$，$n>1$ 时 $\varepsilon(n)=0$，并以 $\mathbf1$ 表示常值函数 $1$。

## 为什么成立（入边，证明在 proofs/）
- [`def.divides`](../nodes/def.divides.md) 整除：用到了定义 整除　[proofs/dep.divides-dirichlet-convolution.md](../proofs/dep.divides-dirichlet-convolution.md)

- …另有入边，续页见 [第 2 页](./def.dirichlet-convolution.2.md)

## 它能推出什么 / 谁在用它
- 被 [`thm.mu-sum`](../nodes/thm.mu-sum.md) Möbius 和的恒等式 用

- …另有出边，续页见 [第 3 页](./def.dirichlet-convolution.3.md)

refs: NIST DLMF §27.5, https://dlmf.nist.gov/27.5

引用：`def.dirichlet-convolution`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
