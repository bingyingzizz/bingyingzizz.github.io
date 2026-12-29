# Euler 函数　`def.euler-phi`
Euler 函数
layer 18 · 定义 · 整除与同余 · 数论
[在星图里打开](../#n=def.euler-phi)　·　[节点索引](../index.md)

相关性质与结果 · [Euler 函数的乘积公式](./prop.euler-phi-product.md) · [Euler 函数的因数和](./prop.euler-phi-divisor-sum.md)

对 $n \ge 1$，$\varphi(n)$ 是 $1, 2, \cdots, n$ 中与 $n$ 互素的整数个数：

$$\varphi(n) = \#\{\, 1 \le a \le n : \gcd(a, n) = 1 \,\} .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.euler-phi.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.euler-phi.3.md)

refs: 华罗庚《数论导引》第二章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Definition 12.1 and Proposition 12.2, p. 64, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
乘积公式见 `prop.euler-phi-product`，与剩余类环单位群的联系见 `prop.zmodn-units`。分圆多项式的次数也由这个计数给出，见 `lem.cyclotomic-factorization`。

引用：`def.euler-phi`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
