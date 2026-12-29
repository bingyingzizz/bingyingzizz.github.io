# Euler 函数的乘积公式　`prop.euler-phi-product`
Euler 函数的积性与素因子乘积公式
layer 21 · 命题 · 整除与同余 · 数论
[在星图里打开](../#n=prop.euler-phi-product)　·　[节点索引](../index.md)

所属主题 · [Euler 函数](./def.euler-phi.md)

$\varphi$ 是积性函数，即正整数 $m,n$ 互素时 $\varphi(mn)=\varphi(m)\varphi(n)$。

**乘积公式**：若 $n = p_{1}^{e_{1}} \cdots p_{r}^{e_{r}}$（$p_i$ 是两两不同的素数，$e_i$ 为正整数，$n=1$ 取空积），则

$$\varphi(n) = n \prod_{i=1}^{r} \left( 1 - \frac{1}{p_{i}} \right).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.euler-phi-product.2.md)

refs: 华罗庚《数论导引》第二章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Corollary 16.8, p. 89 and Problem 16.1, p. 90（乘积公式；n=1 空积）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
一般不能去掉互素条件，例如 $\varphi(4)=2$ 而 $\varphi(2)=1$。

引用：`prop.euler-phi-product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
