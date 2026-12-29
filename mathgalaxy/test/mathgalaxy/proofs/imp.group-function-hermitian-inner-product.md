# 逐项验证第一变元线性、共轭对称性与正定性
`imp.group-function-hermitian-inner-product` · 推出 · strong 边 · 根 `../`

`def.group-function-hermitian-inner-product` 群函数的 Hermite 内积 + `def.inner-product` 内积 + `def.class-function` 类函数 → `prop.group-function-hermitian-inner-product` 群函数内积的良定义

在逐点加法和数乘下，$\mathbb C^G$ 是复向量空间。由 `def.group-function-hermitian-inner-product` 的公式直接得
$$(f+cu,h)_{\mathbb C}=(f,h)_{\mathbb C}+c(u,h)_{\mathbb C},\qquad (h,f)_{\mathbb C}=\overline{(f,h)_{\mathbb C}}.$$
有限群含单位元，故 $|G|>0$。于是
$$(f,f)_{\mathbb C}=\frac1{|G|}\sum_{g\in G}|f(g)|^2\ge0.$$
该有限非负实数和为零当且仅当每个 $f(g)=0$，即 $f=0$。这逐项验证了 `def.inner-product` 的公理。由 `def.class-function`，类函数在逐点加法和数乘下封闭、含零函数，故构成向量子空间；限制后的三个公理直接继承。
