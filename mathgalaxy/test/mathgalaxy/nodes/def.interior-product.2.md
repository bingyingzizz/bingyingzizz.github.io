# 内乘　`def.interior-product`　·　续页（第 2 页）
[在星图里打开](../#n=def.interior-product)　·　第 1 页 [nodes/def.interior-product.md](./def.interior-product.md)

## 陈述（续）
内乘把一个向量场代入微分形式的第一个变量，使次数降一。它与外微分一起出现在 Cartan 公式中。

设 $X \in \mathfrak{X}(M)$、$\omega \in \Omega^{k}(M)$（$k \ge 1$）。**内乘**（也叫内积）$\iota_{X}\omega \in \Omega^{k-1}(M)$ 逐点定义为

$$(\iota_{X}\omega)_{p}(v_{2},\ldots,v_{k}) := \omega_{p}\bigl(X_{p},v_{2},\ldots,v_{k}\bigr);$$

对零次形式，即函数 $f$，规定 $\iota_X f=0$。因此 $\iota_X$ 对每个次数 $k\ge0$ 都有定义，约定 $\Omega^{-1}(M)=0$。运算律和坐标展开见 `prop.interior-product-laws`。

名字叫**内积**（interior product），但它与内积空间里的 $\langle\cdot,\cdot\rangle$ **不是**一回事：前者吃「一个向量 $+$ 一个形式」吐一个低一阶的形式，后者吃「两个向量」吐一个数。

> 续见 [nodes/def.interior-product.3.md](./def.interior-product.3.md)
