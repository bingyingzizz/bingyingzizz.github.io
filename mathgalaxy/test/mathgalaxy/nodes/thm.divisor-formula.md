# τ 与 σ 的乘积公式　`thm.divisor-formula`
用素因子分解算 $\tau(n)$ 与 $\sigma(n)$
layer 21 · 定理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=thm.divisor-formula)　·　[节点索引](../index.md)

所属主题 · [除数函数 τ 与 σ](./def.divisor-function.md)

设 $n = p_{1}^{e_{1}} \cdots p_{r}^{e_{r}}$ 是正整数的素因数分解，各素数两两不同，各 $e_i\ge1$，$n=1$ 时取空积。则

$$\tau(n) = \prod_{i=1}^{r} (e_{i} + 1), \qquad \sigma(n) = \prod_{i=1}^{r} \frac{p_{i}^{\,e_{i}+1} - 1}{p_{i} - 1} .$$
两者都是积性函数，但都不是完全积性函数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.divisor-formula.2.md)

refs: 华罗庚《数论导引》第六章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Proposition 15.2, p. 81 and Proposition 15.5, p. 83（积性与素数幂计算；具体公式见此处证明）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
例如 $12=2^2\cdot3$，故 $\tau(12)=3\cdot2=6$，而 $\sigma(12)=(1+2+4)(1+3)=28$。

引用：`thm.divisor-formula`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
