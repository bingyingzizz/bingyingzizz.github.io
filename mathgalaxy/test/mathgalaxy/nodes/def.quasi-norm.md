# 拟范数与 p-Banach 空间　`def.quasi-norm`
拟范数、$p$-次三角条件与 $p$-Banach 空间
layer 22 · 定义 · L^p 空间 · 实变函数+数学分析
[在星图里打开](../#n=def.quasi-norm)　·　[节点索引](../index.md)

设 $V$ 是实或复向量空间。拟范数是满足下列条件的函数 $N:V\to[0,\infty)$：$N(x)=0\iff x=0$，$N(\lambda x)=|\lambda|N(x)$，并存在与向量无关的常数 $C\ge1$，使 $N(x+y)\le C(N(x)+N(y))$。若 $0<p\le1$ 且它还满足
$$N(x+y)^p\le N(x)^p+N(y)^p,$$
称它满足 $p$-次三角条件。此时 $d(x,y)=N(x-y)^p$ 是度量（正定性、对称性和三角不等式分别来自正定性、绝对齐次性和幂次估计）。若该度量完备，称 $(V,N)$ 为 $p$-Banach 空间。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.quasi-norm.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.quasi-norm.3.md)

refs: N. J. Kalton, Quasi-Banach spaces, Handbook of the Geometry of Banach Spaces, Vol. 2 (2003), §2, p. 1102

> 说明见 `notes/def.quasi-norm.md`

引用：`def.quasi-norm`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
